
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import ExamMatrixTable from './components/ExamMatrixTable';
import SelectionScreen from './components/SelectionScreen';
import LoginScreen from './components/LoginScreen';
import PasswordModal from './components/PasswordModal';
import { allGradesData } from './constants/matrixData';
import { Topic, CellData, MatrixTotals, TotalRow, KnowledgeUnit, ScoreConfig } from './types';
import { asBlob } from 'html-docx-js-typescript';
import { saveAs } from 'file-saver';

// Declares libraries from CDN script for TypeScript
declare const XLSX: any;
declare const jspdf: any;
declare const html2canvas: any;

const toRoman = (num: number): string => {
    const map = [
        { value: 1000, symbol: 'M' }, { value: 900, symbol: 'CM' },
        { value: 500, symbol: 'D' }, { value: 400, symbol: 'CD' },
        { value: 100, symbol: 'C' }, { value: 90, symbol: 'XC' },
        { value: 50, symbol: 'L' }, { value: 40, symbol: 'XL' },
        { value: 10, symbol: 'X' }, { value: 9, symbol: 'IX' },
        { value: 5, symbol: 'V' }, { value: 4, symbol: 'IV' },
        { value: 1, symbol: 'I' },
    ];
    let result = '';
    for (const { value, symbol } of map) {
        while (num >= value) {
            result += symbol;
            num -= value;
        }
    }
    return result;
};

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('app_authenticated') === 'true');
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('is_admin') === 'true');
  
  const [matrixData, setMatrixData] = useState<Topic[] | null>(null);
  const [matrixTotals, setMatrixTotals] = useState<MatrixTotals | null>(null);
  const [scoreConfig, setScoreConfig] = useState<ScoreConfig | null>(null);
  const [selectedGrade, setSelectedGrade] = useState<string | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [scoresPerQuestion, setScoresPerQuestion] = useState<{ mc: number; tf: number; sa: number }>({ mc: 0, tf: 0, sa: 0 });

  const [isGeneratingTest, setIsGeneratingTest] = useState<boolean>(false);
  const [generatedTests, setGeneratedTests] = useState<string[]>([]);
  const [currentTestIndex, setCurrentTestIndex] = useState<number>(0);
  const [numberOfTestsToGenerate, setNumberOfTestsToGenerate] = useState<number>(1);
  const [generationError, setGenerationError] = useState<string | null>(null);
  
  const [generatedEnglishTests, setGeneratedEnglishTests] = useState<(string | null)[]>([]);
  const [isTranslating, setIsTranslating] = useState<boolean>(false);
  const [displayLanguage, setDisplayLanguage] = useState<'vi' | 'en'>('vi');
  
  const [isGeneratingDocx, setIsGeneratingDocx] = useState<boolean>(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  const handleLoginSuccess = (isAdminLogin: boolean) => {
    localStorage.setItem('app_authenticated', 'true');
    setIsAuthenticated(true);
    if (isAdminLogin) {
      localStorage.setItem('is_admin', 'true');
      setIsAdmin(true);
    }
  };

  const handlePasswordChange = (newPassword: string) => {
    localStorage.setItem('app_custom_password', newPassword);
    setIsPasswordModalOpen(false);
    alert('Đã cập nhật mật khẩu thành công!');
  };

  const calculateAllTotals = (data: Topic[]): MatrixTotals => {
    const initialTotalRow: TotalRow = {
        mc: { know: 0, understand: 0, apply: 0 },
        tf: { know: 0, understand: 0, apply: 0 },
        sa: { know: 0, understand: 0, apply: 0 },
        essay: { know: 0, understand: 0, apply: 0 },
        total: { know: 0, understand: 0, apply: 0 },
        scorePercentage: ''
    };

    const totalQuestions: TotalRow = JSON.parse(JSON.stringify(initialTotalRow));
    const totalScores: TotalRow = JSON.parse(JSON.stringify(initialTotalRow));

    const questionTypes: (keyof KnowledgeUnit['levels'])[] = ['mc', 'tf', 'sa', 'essay'];
    const cognitiveLevels: (keyof KnowledgeUnit['levels']['mc'])[] = ['know', 'understand', 'apply'];

    data.forEach(topic => {
        topic.units.forEach(unit => {
            questionTypes.forEach(qType => {
                cognitiveLevels.forEach(cLevel => {
                    if (unit.levels[qType] && unit.levels[qType][cLevel]) {
                        const cell = unit.levels[qType][cLevel];
                        (totalQuestions[qType][cLevel] as number) += cell.questions;
                        (totalScores[qType][cLevel] as number) += cell.score;
                    }
                });
            });
        });
    });
    
    cognitiveLevels.forEach(cLevel => {
        questionTypes.forEach(qType => {
            (totalQuestions.total[cLevel] as number) += totalQuestions[qType][cLevel] as number;
            (totalScores.total[cLevel] as number) += totalScores[qType][cLevel] as number;
        });
    });

    const grandTotalScore = (totalScores.total.know as number) + (totalScores.total.understand as number) + (totalScores.total.apply as number);
    const percentage: TotalRow = JSON.parse(JSON.stringify(initialTotalRow));

    questionTypes.forEach(qType => {
        cognitiveLevels.forEach(cLevel => {
            const score = totalScores[qType][cLevel] as number;
            percentage[qType][cLevel] = grandTotalScore > 0 ? `${Math.round((score / grandTotalScore) * 100)}%` : '0%';
        });
    });
    cognitiveLevels.forEach(cLevel => {
        const score = totalScores.total[cLevel] as number;
        percentage.total[cLevel] = grandTotalScore > 0 ? `${Math.round((score / grandTotalScore) * 100)}%` : '0%';
    });

    totalScores.scorePercentage = grandTotalScore.toFixed(2);
    percentage.scorePercentage = grandTotalScore > 0 ? '100%' : '0%';
    
    return { totalQuestions, totalScores, percentage };
  };

  const handleGenerateMatrix = (selectedLessons: string[], newScoreConfig: ScoreConfig, grade: string, difficulty: string) => {
    if (selectedLessons.length === 0) return;
    let fullCurriculum: any[] = [];
    if (grade.includes('10')) fullCurriculum = [...fullCurriculum, ...(allGradesData['10']?.map(t => ({...t, topicName: `[Lớp 10] ${t.topicName}`})) || [])];
    if (grade.includes('11')) fullCurriculum = [...fullCurriculum, ...(allGradesData['11']?.map(t => ({...t, topicName: `[Lớp 11] ${t.topicName}`})) || [])];
    if (grade.includes('12')) fullCurriculum = [...fullCurriculum, ...(allGradesData['12']?.map(t => ({...t, topicName: `[Lớp 12] ${t.topicName}`})) || [])];

    let totalMcQuestions = newScoreConfig.mc > 0 ? Math.round(newScoreConfig.mc / 0.25) : 0;
    let TOTAL_TF_QUESTIONS = newScoreConfig.tf > 0 ? 4 : 0;

    if (difficulty === 'Nâng cao' || difficulty === 'HSG') {
        if (newScoreConfig.mc > 0) totalMcQuestions = 30;
        if (newScoreConfig.tf > 0) TOTAL_TF_QUESTIONS = 5;
    }

    const mcScorePerQuestion = totalMcQuestions > 0 ? newScoreConfig.mc / totalMcQuestions : 0;
    const tfScorePerQuestion = TOTAL_TF_QUESTIONS > 0 ? newScoreConfig.tf / TOTAL_TF_QUESTIONS : 0;
    const totalSaQuestions = newScoreConfig.sa > 0 ? Math.round(newScoreConfig.sa / 0.5) : 0;
    const saScorePerQuestion = totalSaQuestions > 0 ? newScoreConfig.sa / totalSaQuestions : 0;
    
    setScoresPerQuestion({ mc: mcScorePerQuestion, tf: tfScorePerQuestion, sa: saScorePerQuestion });

    const distributeWithRounding = (total: number, ratios: { know: number; understand: number; apply: number }) => {
        if (total === 0) return { know: 0, understand: 0, apply: 0 };
        const know = Math.round(total * ratios.know);
        const understand = Math.round(total * ratios.understand);
        const apply = total - know - understand;
        return { know, understand, apply };
    };

    const cognitiveRatios = { know: 0.4, understand: 0.3, apply: 0.3 };
    
    let mcDist = distributeWithRounding(totalMcQuestions, cognitiveRatios);
    if (difficulty === 'HSG') {
        mcDist = { know: 5, understand: 10, apply: 15 };
    }
    
    const tfDist = distributeWithRounding(TOTAL_TF_QUESTIONS, cognitiveRatios);
    const saDist = distributeWithRounding(totalSaQuestions, cognitiveRatios);

    const essayDist = { know: 0, understand: 0, apply: 0 };
    const essayScoreDist = { know: 0, understand: 0, apply: 0 };
    if (newScoreConfig.essay > 0) {
        if (newScoreConfig.essay <= 1.5) {
            essayDist.apply = 1;
            essayScoreDist.apply = newScoreConfig.essay;
        } else {
            essayDist.understand = 1;
            essayScoreDist.understand = 1.0;
            essayDist.apply = 1;
            essayScoreDist.apply = newScoreConfig.essay - 1.0;
        }
    }

    const questionPlan = { mc: mcDist, tf: tfDist, sa: saDist, essay: essayDist };
    const lessonDistribution: { [lessonName: string]: any } = {};
    selectedLessons.forEach(lesson => {
        lessonDistribution[lesson] = JSON.parse(JSON.stringify(fullCurriculum[0].units[0].levels));
         Object.keys(lessonDistribution[lesson]).forEach(qType => {
            Object.keys(lessonDistribution[lesson][qType]).forEach(cLevel => {
                lessonDistribution[lesson][qType][cLevel] = { questions: 0, score: 0 };
            });
        });
    });
    
    const lessonCount = selectedLessons.length;
    const randomDistribute = (qType: string, cLevel: 'know' | 'understand' | 'apply', total: number) => {
        if (lessonCount === 0) return;
        for (let i = 0; i < total; i++) {
            const randomLessonIndex = Math.floor(Math.random() * lessonCount);
            const lessonName = selectedLessons[randomLessonIndex];
            lessonDistribution[lessonName][qType][cLevel].questions++;
        }
    };
    
    randomDistribute('mc', 'know', questionPlan.mc.know);
    randomDistribute('mc', 'understand', questionPlan.mc.understand);
    randomDistribute('mc', 'apply', questionPlan.mc.apply);
    randomDistribute('tf', 'know', questionPlan.tf.know);
    randomDistribute('tf', 'understand', questionPlan.tf.understand);
    randomDistribute('tf', 'apply', questionPlan.tf.apply);
    randomDistribute('sa', 'know', questionPlan.sa.know);
    randomDistribute('sa', 'understand', questionPlan.sa.understand);
    randomDistribute('sa', 'apply', questionPlan.sa.apply);

    selectedLessons.forEach(lessonName => {
        const dist = lessonDistribution[lessonName];
        dist.mc.know.score = dist.mc.know.questions * mcScorePerQuestion;
        dist.mc.understand.score = dist.mc.understand.questions * mcScorePerQuestion;
        dist.mc.apply.score = dist.mc.apply.questions * mcScorePerQuestion;
        dist.tf.know.score = dist.tf.know.questions * tfScorePerQuestion;
        dist.tf.understand.score = dist.tf.understand.questions * tfScorePerQuestion;
        dist.tf.apply.score = dist.tf.apply.questions * tfScorePerQuestion;
        dist.sa.know.score = dist.sa.know.questions * saScorePerQuestion;
        dist.sa.understand.score = dist.sa.understand.questions * saScorePerQuestion;
        dist.sa.apply.score = dist.sa.apply.questions * saScorePerQuestion;
    });

    let lessonIndex = 0;
    if (newScoreConfig.essay > 0) {
        if (essayDist.understand > 0) {
            const lessonName = selectedLessons[lessonIndex];
            lessonDistribution[lessonName].essay.understand.questions++;
            lessonDistribution[lessonName].essay.understand.score += essayScoreDist.understand;
            lessonIndex = (lessonIndex + 1) % lessonCount;
        }
        if (essayDist.apply > 0) {
            const lessonName = selectedLessons[lessonIndex];
            lessonDistribution[lessonName].essay.apply.questions++;
            lessonDistribution[lessonName].essay.apply.score += essayScoreDist.apply;
            lessonIndex = (lessonIndex + 1) % lessonCount;
        }
    }

    const generatedMatrixData = fullCurriculum.map(topic => ({
        ...topic,
        units: topic.units
            .filter(unit => selectedLessons.includes(unit.name))
            .map(unit => ({
                ...unit,
                levels: lessonDistribution[unit.name]
            }))
    })).filter(topic => topic.units.length > 0);

    const newTotals = calculateAllTotals(generatedMatrixData);
    setMatrixData(generatedMatrixData);
    setMatrixTotals(newTotals);
    setScoreConfig(newScoreConfig);
    setSelectedGrade(grade);
    setSelectedDifficulty(difficulty);
  };
  
  const handleMatrixCellChange = (
    topicIndex: number,
    unitIndex: number,
    qType: keyof KnowledgeUnit['levels'],
    cLevel: keyof KnowledgeUnit['levels']['mc'],
    newQuestionCount: number
  ) => {
    if (!matrixData) return;
    const newMatrixData = JSON.parse(JSON.stringify(matrixData));
    const unit = newMatrixData[topicIndex].units[unitIndex];
    const cell = unit.levels[qType][cLevel];
    const oldQuestionCount = cell.questions;
    cell.questions = newQuestionCount;

    if (qType === 'mc' || qType === 'tf' || qType === 'sa') {
        cell.score = newQuestionCount * scoresPerQuestion[qType];
    } else if (qType === 'essay') {
        if (oldQuestionCount > 0) {
            const scorePerExistingQuestion = cell.score / oldQuestionCount;
            cell.score = newQuestionCount * scorePerExistingQuestion;
        } else if (newQuestionCount > 0) {
            cell.score = newQuestionCount * 1.0;
        } else {
            cell.score = 0;
        }
    }
    setMatrixData(newMatrixData);
    setMatrixTotals(calculateAllTotals(newMatrixData));
  };

  const handleBackToSelection = () => {
    setMatrixData(null);
    setMatrixTotals(null);
    setScoreConfig(null);
    setSelectedGrade(null);
    setGeneratedTests([]);
    setGeneratedEnglishTests([]);
    setNumberOfTestsToGenerate(1);
    setCurrentTestIndex(0);
    setDisplayLanguage('vi');
    setGenerationError(null);
  };

  const handleExportSpecification = () => {
    if (!matrixData || !matrixTotals || !scoreConfig || !selectedGrade) return;
    const showMc = scoreConfig.mc > 0;
    const showTf = scoreConfig.tf > 0;
    const showSa = scoreConfig.sa > 0;
    const showEssay = scoreConfig.essay > 0;
    const ws_data: (string | number | null)[][] = [];
    const merges = [];
    const h1 = ["TT", "Chủ đề/Chương", "Nội dung/đơn vị kiến thức", "Yêu cầu cần đạt", "Số câu hỏi ở các mức độ đánh giá"];
    const h2 = [null, null, null, null, null];
    const h3 = [null, null, null, null];
    const h4 = [null, null, null, null];
    let tnkqCols = 0;
    if (showMc) tnkqCols += 3;
    if (showTf) tnkqCols += 3;
    if (showSa) tnkqCols += 3;
    let essayCols = 0;
    if (showEssay) essayCols += 3;
    const totalDataCols = tnkqCols + essayCols;
    h1.push(...Array(totalDataCols - 1).fill(null));
    if (totalDataCols > 0) merges.push({ s: { r: 0, c: 4 }, e: { r: 0, c: 3 + totalDataCols } });
    let currentCol = 4;
    if (tnkqCols > 0) {
        h2[4] = "TNKQ";
        if (tnkqCols > 1) h2.push(...Array(tnkqCols - 1).fill(null));
        merges.push({ s: { r: 1, c: 4 }, e: { r: 1, c: 3 + tnkqCols } });
    }
    if (showMc) {
        h3.push("Nhiều lựa chọn", null, null);
        h4.push("Biết", "Hiểu", "Vận dụng");
        merges.push({ s: { r: 2, c: currentCol }, e: { r: 2, c: currentCol + 2 } });
        currentCol += 3;
    }
    if (showTf) {
        h3.push("Đúng - Sai", null, null);
        h4.push("Biết", "Hiểu", "Vận dụng");
        merges.push({ s: { r: 2, c: currentCol }, e: { r: 2, c: currentCol + 2 } });
        currentCol += 3;
    }
    if (showSa) {
        h3.push("Trả lời ngắn", null, null);
        h4.push("Biết", "Hiểu", "Vận dụng");
        merges.push({ s: { r: 2, c: currentCol }, e: { r: 2, c: currentCol + 2 } });
        currentCol += 3;
    }
    if (showEssay) {
        h2.push(...(tnkqCols === 0 ? ["Tự luận"] : [null]), ...Array(essayCols - (tnkqCols === 0 ? 1: 0)).fill(null));
        merges.push({ s: { r: 1, c: currentCol }, e: { r: 1, c: currentCol + 2 } });
        h3.push("Biết", "Hiểu", "Vận dụng");
        h4.push(null, null, null);
        merges.push({ s: { r: 2, c: currentCol }, e: { r: 3, c: currentCol } });
        merges.push({ s: { r: 2, c: currentCol + 1 }, e: { r: 3, c: currentCol + 1 } });
        merges.push({ s: { r: 2, c: currentCol + 2 }, e: { r: 3, c: currentCol + 2 } });
    }
    ws_data.push(h1, h2, h3, h4);
    merges.push({ s: { r: 0, c: 0 }, e: { r: 3, c: 0 } }, { s: { r: 0, c: 1 }, e: { r: 3, c: 1 } }, { s: { r: 0, c: 2 }, e: { r: 3, c: 2 } }, { s: { r: 0, c: 3 }, e: { r: 3, c: 3 } });

    let currentRowIndex = ws_data.length;
    matrixData.forEach((topic, topicIndex) => {
        const topicStartRow = currentRowIndex;
        if (!topic.units || topic.units.length === 0) return;
        topic.units.forEach((unit, unitIndex) => {
            const formatCellForSpec = (cell: CellData) => cell.questions === 0 ? null : `${cell.questions}(${Number(cell.score.toFixed(2))})`;
            const allRequirements = [unit.requirements?.know, unit.requirements?.understand, unit.requirements?.apply].filter(req => req && req.trim() !== '').join('\n');
            const formattedRequirements = allRequirements.split('\n').filter(line => line.trim() !== '').map(line => `- ${line.trim()}`).join('\n');
            const finalRequirements = formattedRequirements || '- Yêu cầu cần đạt chưa được xác định.';
            const unitRow: (string | number | null)[] = [null, null, unit.name, finalRequirements];
            if (unitIndex === 0) { unitRow[0] = toRoman(topicIndex + 1); unitRow[1] = topic.topicName; }
            if (showMc) unitRow.push(formatCellForSpec(unit.levels.mc.know), formatCellForSpec(unit.levels.mc.understand), formatCellForSpec(unit.levels.mc.apply));
            if (showTf) unitRow.push(formatCellForSpec(unit.levels.tf.know), formatCellForSpec(unit.levels.tf.understand), formatCellForSpec(unit.levels.tf.apply));
            if (showSa) unitRow.push(formatCellForSpec(unit.levels.sa.know), formatCellForSpec(unit.levels.sa.understand), formatCellForSpec(unit.levels.sa.apply));
            if (showEssay) unitRow.push(formatCellForSpec(unit.levels.essay.know), formatCellForSpec(unit.levels.essay.understand), formatCellForSpec(unit.levels.essay.apply));
            ws_data.push(unitRow);
            currentRowIndex++;
        });
        const topicEndRow = currentRowIndex - 1;
        if (topicStartRow <= topicEndRow) { merges.push({ s: { r: topicStartRow, c: 0 }, e: { r: topicEndRow, c: 0 } }, { s: { r: topicStartRow, c: 1 }, e: { r: topicEndRow, c: 1 } }); }
    });

    const { totalQuestions, totalScores, percentage } = matrixTotals;
    const buildTotalRow = (title: string, data: TotalRow, formatter: (val: any) => any = (v) => v) => {
        const row = [title, null, null, null];
        const formattedData: (string|number|null)[] = [];
        if (showMc) formattedData.push(formatter(data.mc.know), formatter(data.mc.understand), formatter(data.mc.apply));
        if (showTf) formattedData.push(formatter(data.tf.know), formatter(data.tf.understand), formatter(data.tf.apply));
        if (showSa) formattedData.push(formatter(data.sa.know), formatter(data.sa.understand), formatter(data.sa.apply));
        if (showEssay) formattedData.push(formatter(data.essay.know), formatter(data.essay.understand), formatter(data.essay.apply));
        return [...row, ...formattedData];
    };
    ws_data.push(buildTotalRow("Tổng số câu", totalQuestions, v => v > 0 ? v : null), buildTotalRow("Tổng số điểm", totalScores, v => v > 0 ? Number(parseFloat(String(v)).toFixed(2)) : null), buildTotalRow("Tỉ lệ %", percentage, v => v !== '0%' ? v.replace('%', '') : null));
    const totalRowStart = ws_data.length - 3;
    merges.push({ s: { r: totalRowStart, c: 0 }, e: { r: totalRowStart, c: 3 } }, { s: { r: totalRowStart + 1, c: 0 }, e: { r: totalRowStart + 1, c: 3 } }, { s: { r: totalRowStart + 2, c: 0 }, e: { r: totalRowStart + 2, c: 3 } });

    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    ws['!merges'] = merges;
    
    if (ws['!ref']) {
      const range = XLSX.utils.decode_range(ws['!ref'] as string);
      for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cell_address = { c: C, r: R };
          const cell_ref = XLSX.utils.encode_cell(cell_address);
          if (!ws[cell_ref]) {
            ws[cell_ref] = { t: "s", v: "" };
          }
          
          ws[cell_ref].s = {
            font: { name: "Times New Roman", sz: 12 },
            border: {
              top: { style: "thin" },
              bottom: { style: "thin" },
              left: { style: "thin" },
              right: { style: "thin" }
            },
            alignment: {
              vertical: "center",
              horizontal: C === 3 && R > 3 ? "left" : "center",
              wrapText: true
            }
          };
          
          if (R <= 3 || (R >= ws_data.length - 3)) {
              ws[cell_ref].s.font.bold = true;
              if (R <= 3) ws[cell_ref].s.alignment.horizontal = "center";
          }
        }
      }
      
      ws['!cols'] = [
          { wch: 5 },
          { wch: 25 },
          { wch: 25 },
          { wch: 45 },
      ];
      for (let i = 4; i <= range.e.c; i++) {
          ws['!cols'].push({ wch: 10 });
      }
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "BanDacTa");
    XLSX.writeFile(wb, `BanDacTa_TinHoc${selectedGrade}_TuDong.xlsx`);
  };

  const handleExportToExcel = () => {
    if (!matrixData || !matrixTotals || !scoreConfig) return;
    const showSa = scoreConfig.sa > 0;
    const showEssay = scoreConfig.essay > 0;
    const formatCell = (cell: CellData) => (cell.questions === 0 && cell.score === 0) ? "" : `${cell.questions}\n(${Number(cell.score.toFixed(2))})`;
    const calculateTopicTotals = (topic: Topic) => {
      const total = { know: { questions: 0, score: 0 }, understand: { questions: 0, score: 0 }, apply: { questions: 0, score: 0 }, totalScore: 0 };
      topic.units.forEach(unit => {
        Object.values(unit.levels).forEach(type => {
          total.know.questions += type.know.questions; total.know.score += type.know.score;
          total.understand.questions += type.understand.questions; total.understand.score += type.understand.score;
          total.apply.questions += type.apply.questions; total.apply.score += type.apply.score;
        });
      });
      total.totalScore = total.know.score + total.understand.score + total.apply.score;
      return total;
    };
    const h1 = ["STT", "Tên chủ đề/Chương", "Nội dung/Đơn vị kiến thức", "Mức độ đánh giá"];
    const h2 = [null, null, null, "Trắc nghiệm khách quan (TNKQ)"];
    const h3 = [null, null, null, "Nhiều lựa chọn", null, null, "Đúng - Sai", null, null];
    const h4 = [null, null, null, "Biết", "Hiểu", "Vận dụng", "Biết", "Hiểu", "Vận dụng"];
    let tnkqCols = 6;
    if (showSa) { h3.push("Trả lời ngắn", null, null); h4.push("Biết", "Hiểu", "Vận dụng"); tnkqCols += 3; }
    h2.push(...Array(tnkqCols - 1).fill(null));
    let contentColsTotal = tnkqCols;
    if (showEssay) { h2.push("Tự luận (TL)", null, null); h3.push("Biết", "Hiểu", "Vận dụng"); h4.push(null, null, null); contentColsTotal += 3; }
    h1.push(...Array(contentColsTotal - 1).fill(null), "Tổng", null, null, "Tỉ lệ % điểm");
    h2.push(null, null, null); h3.push("Biết", "Hiểu", "Vận dụng"); h4.push(null, null, null);
    const ws_data: (string | number | null)[][] = [h1, h2, h3, h4];
    let topicCounter = 0;
    matrixData.forEach((topic) => {
        topicCounter++;
        const topicTotals = calculateTopicTotals(topic);
        const topicRow: (string | number | null)[] = [toRoman(topicCounter), topic.topicName, null];
        topicRow.push(...Array(contentColsTotal).fill(null), formatCell({ questions: topicTotals.know.questions, score: topicTotals.know.score }), formatCell({ questions: topicTotals.understand.questions, score: topicTotals.understand.score }), formatCell({ questions: topicTotals.apply.questions, score: topicTotals.apply.score }), `${Math.round(topicTotals.totalScore / parseFloat(matrixTotals.totalScores.scorePercentage) * 100)}%`);
        ws_data.push(topicRow);
        let unitCounter = 0;
        topic.units.forEach((unit) => {
            unitCounter++;
            const unitTotals = {
                know: unit.levels.mc.know.questions + unit.levels.tf.know.questions + (showSa ? unit.levels.sa.know.questions : 0) + (showEssay ? unit.levels.essay.know.questions : 0),
                knowScore: unit.levels.mc.know.score + unit.levels.tf.know.score + (showSa ? unit.levels.sa.know.score : 0) + (showEssay ? unit.levels.essay.know.score : 0),
                understand: unit.levels.mc.understand.questions + unit.levels.tf.understand.questions + (showSa ? unit.levels.sa.understand.questions : 0) + (showEssay ? unit.levels.essay.understand.questions : 0),
                understandScore: unit.levels.mc.understand.score + unit.levels.tf.understand.score + (showSa ? unit.levels.sa.understand.score : 0) + (showEssay ? unit.levels.essay.understand.score : 0),
                apply: unit.levels.mc.apply.questions + unit.levels.tf.apply.questions + (showSa ? unit.levels.sa.apply.questions : 0) + (showEssay ? unit.levels.essay.apply.questions : 0),
                applyScore: unit.levels.mc.apply.score + unit.levels.tf.apply.score + (showSa ? unit.levels.sa.apply.score : 0) + (showEssay ? unit.levels.essay.apply.score : 0),
            };
            const unitRow: (string | number | null)[] = [unitCounter, null, unit.name, formatCell(unit.levels.mc.know), formatCell(unit.levels.mc.understand), formatCell(unit.levels.mc.apply), formatCell(unit.levels.tf.know), formatCell(unit.levels.tf.understand), formatCell(unit.levels.tf.apply)];
            if (showSa) unitRow.push(formatCell(unit.levels.sa.know), formatCell(unit.levels.sa.understand), formatCell(unit.levels.sa.apply));
            if (showEssay) unitRow.push(formatCell(unit.levels.essay.know), formatCell(unit.levels.essay.understand), formatCell(unit.levels.essay.apply));
            unitRow.push(unitTotals.know > 0 ? `${unitTotals.know}\n(${Number(unitTotals.knowScore.toFixed(2))})` : '', unitTotals.understand > 0 ? `${unitTotals.understand}\n(${Number(unitTotals.understandScore.toFixed(2))})` : '', unitTotals.apply > 0 ? `${unitTotals.apply}\n(${Number(unitTotals.applyScore.toFixed(2))})` : '', null);
            ws_data.push(unitRow);
        });
    });
    const { totalQuestions, totalScores, percentage } = matrixTotals;
    const buildTotalRow = (title: string, data: TotalRow, valueKey: 'scorePercentage') => {
        const row: (string | number | null)[] = [title, null, null, data.mc.know, data.mc.understand, data.mc.apply, data.tf.know, data.tf.understand, data.tf.apply];
        if (showSa) row.push(data.sa.know, data.sa.understand, data.sa.apply);
        if (showEssay) row.push(data.essay.know, data.essay.understand, data.essay.apply);
        row.push(data.total.know, data.total.understand, data.total.apply);
        if (valueKey === 'scorePercentage' && title === 'Tổng số câu') { row.push((data.total.know as number) + (data.total.understand as number) + (data.total.apply as number)); }
        else { row.push(data[valueKey]); }
        return row;
    };
    ws_data.push(buildTotalRow("Tổng số câu", totalQuestions, 'scorePercentage'), buildTotalRow("Tổng số điểm", totalScores, 'scorePercentage'), buildTotalRow("Tỉ lệ %", percentage, 'scorePercentage'));
    const ws = XLSX.utils.aoa_to_sheet(ws_data);
    const totalStartCol = contentColsTotal + 3;
    const merges = [{ s: { r: 0, c: 0 }, e: { r: 3, c: 0 } }, { s: { r: 0, c: 1 }, e: { r: 3, c: 1 } }, { s: { r: 0, c: 2 }, e: { r: 3, c: 2 } }, { s: { r: 0, c: totalStartCol + 3 }, e: { r: 3, c: totalStartCol + 3 } }, { s: { r: 0, c: 3 }, e: { r: 0, c: totalStartCol -1 } }, { s: { r: 1, c: 3 }, e: { r: 1, c: 3 + tnkqCols - 1 } }, { s: { r: 2, c: 3 }, e: { r: 2, c: 5 } }, { s: { r: 2, c: 6 }, e: { r: 2, c: 8 } }, { s: { r: 0, c: totalStartCol }, e: { r: 1, c: totalStartCol + 2 } }, { s: { r: 2, c: totalStartCol }, e: { r: 3, c: totalStartCol } }, { s: { r: 2, c: totalStartCol + 1 }, e: { r: 3, c: totalStartCol + 1 } }, { s: { r: 2, c: totalStartCol + 2 }, e: { r: 3, c: totalStartCol + 2 } }];
    let nextCol = 9;
    if (showSa) { merges.push({ s: { r: 2, c: nextCol }, e: { r: 2, c: nextCol + 2 } }); nextCol += 3; }
    if (showEssay) { merges.push({ s: { r: 1, c: nextCol }, e: { r: 1, c: nextCol + 2 } }, { s: { r: 2, c: nextCol }, e: { r: 3, c: nextCol } }, { s: { r: 2, c: nextCol + 1 }, e: { r: 3, c: nextCol + 1 } }, { s: { r: 2, c: nextCol + 2 }, e: { r: 3, c: nextCol + 2 } }); }
    let currentRow = 4;
    matrixData.forEach(topic => { merges.push({ s: { r: currentRow, c: 1 }, e: { r: currentRow, c: 2 } }, { s: { r: currentRow, c: 3 }, e: { r: currentRow, c: 3 + contentColsTotal -1 }}); currentRow += topic.units.length + 1; });
    const totalRowStart = ws_data.length - 3;
    merges.push({ s: { r: totalRowStart, c: 0 }, e: { r: totalRowStart, c: 2 } }, { s: { r: totalRowStart + 1, c: 0 }, e: { r: totalRowStart + 1, c: 2 } }, { s: { r: totalRowStart + 2, c: 0 }, e: { r: totalRowStart + 2, c: 2 } });
    ws['!merges'] = merges;
    
    if (ws['!ref']) {
      const range = XLSX.utils.decode_range(ws['!ref'] as string);
      for (let R = range.s.r; R <= range.e.r; ++R) {
        for (let C = range.s.c; C <= range.e.c; ++C) {
          const cell_address = { c: C, r: R };
          const cell_ref = XLSX.utils.encode_cell(cell_address);
          if (!ws[cell_ref]) {
            ws[cell_ref] = { t: "s", v: "" };
          }
          
          ws[cell_ref].s = {
            font: { name: "Times New Roman", sz: 12 },
            border: {
              top: { style: "thin" },
              bottom: { style: "thin" },
              left: { style: "thin" },
              right: { style: "thin" }
            },
            alignment: {
              vertical: "center",
              horizontal: C === 2 && R > 3 ? "left" : "center",
              wrapText: true
            }
          };
          
          if (R <= 3 || (R >= ws_data.length - 3)) {
              ws[cell_ref].s.font.bold = true;
              if (R <= 3) ws[cell_ref].s.alignment.horizontal = "center";
          }
        }
      }
      
      ws['!cols'] = [
          { wch: 5 },
          { wch: 25 },
          { wch: 35 },
      ];
      for (let i = 3; i <= range.e.c; i++) {
          ws['!cols'].push({ wch: 8 });
      }
    }

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "MaTranDeKiemTra");
    XLSX.writeFile(wb, `MaTran_TinHoc${selectedGrade}_TuDong.xlsx`);
  };

  const formatMatrixForPrompt = (data: Topic[], grade: string, config: ScoreConfig): string => {
    let promptString = `MA TRẬN VÀ YÊU CẦU ĐỀ KIỂM TRA MÔN TIN HỌC LỚP ${grade} - SÁCH CÁNH DIỀU\n\n`;
    promptString += `PHÂN BỐ ĐIỂM:\n- Trắc nghiệm nhiều lựa chọn: ${config.mc} điểm\n- Trắc nghiệm Đúng-Sai: ${config.tf} điểm\n- Trắc nghiệm Trả lời ngắn: ${config.sa} điểm\n- Tự luận: ${config.essay} điểm\n\n`;
    promptString += `CHI TIẾT MA TRẬN:\n`;
    data.forEach(topic => {
      const topicHasQuestions = topic.units.some(unit => Object.values(unit.levels).some(level => Object.values(level).some(cell => cell.questions > 0)));
      if (!topicHasQuestions) return;
      promptString += `\n# CHỦ ĐỀ: ${topic.topicName}\n`;
      topic.units.forEach(unit => {
        const unitHasQuestions = Object.values(unit.levels).some(level => Object.values(level).some(cell => cell.questions > 0));
        if (!unitHasQuestions) return;
        promptString += `## Bài học: ${unit.name}\n### Yêu cầu cần đạt:\n- Biết: ${unit.requirements?.know || 'Không có'}\n- Hiểu: ${unit.requirements?.understand || 'Không có'}\n- Vận dụng: ${unit.requirements?.apply || 'Không có'}\n### Số lượng câu hỏi:\n`;
        const qTypes: { key: keyof typeof unit.levels; name: string }[] = [{ key: 'mc', name: 'Nhiều lựa chọn' }, { key: 'tf', name: 'Đúng-Sai' }, { key: 'sa', name: 'Trả lời ngắn' }, { key: 'essay', name: 'Tự luận' }];
        const cLevels: { key: keyof typeof unit.levels.mc; name: string }[] = [{ key: 'know', name: 'Biết' }, { key: 'understand', name: 'Hiểu' }, { key: 'apply', name: 'Vận dụng' }];
        qTypes.forEach(qType => { cLevels.forEach(cLevel => { const cell = unit.levels[qType.key][cLevel.key]; if (cell.questions > 0) promptString += `- ${qType.name} - ${cLevel.name}: ${cell.questions} câu\n`; }); });
      });
    });
    return promptString;
  };

  const handleGenerateTest = async () => {
    if (!matrixData || !selectedGrade || !scoreConfig || !matrixTotals) return;
    setIsGeneratingTest(true);
    setGenerationError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const matrixPromptData = formatMatrixForPrompt(matrixData, selectedGrade, scoreConfig);
      
      const totalMc = (matrixTotals.totalQuestions.mc.know as number) + (matrixTotals.totalQuestions.mc.understand as number) + (matrixTotals.totalQuestions.mc.apply as number);
      const totalTf = (matrixTotals.totalQuestions.tf.know as number) + (matrixTotals.totalQuestions.tf.understand as number) + (matrixTotals.totalQuestions.tf.apply as number);
      const totalSa = (matrixTotals.totalQuestions.sa.know as number) + (matrixTotals.totalQuestions.sa.understand as number) + (matrixTotals.totalQuestions.sa.apply as number);
      const totalEssay = (matrixTotals.totalQuestions.essay.know as number) + (matrixTotals.totalQuestions.essay.understand as number) + (matrixTotals.totalQuestions.essay.apply as number);

      let partTitles = '';
      let partIndex = 1;
      if (totalMc > 0) {
          partTitles += `  - Tiêu đề Phần ${toRoman(partIndex)}: <h4 style="font-weight: bold; margin-top: 15px;">PHẦN ${toRoman(partIndex)}. Câu trắc nghiệm nhiều phương án lựa chọn. Thí sinh trả lời từ câu 1 đến câu ${totalMc}. Mỗi câu hỏi thí sinh chỉ chọn một phương án.</h4>\n`;
          partIndex++;
      }
      if (totalTf > 0) {
          partTitles += `  - Tiêu đề Phần ${toRoman(partIndex)}: <h4 style="font-weight: bold; margin-top: 15px;">PHẦN ${toRoman(partIndex)}. Câu trắc nghiệm đúng sai. Thí sinh trả lời từ câu 1 đến câu ${totalTf}. Trong mỗi ý a), b), c), d) ở mỗi câu, thí sinh chọn đúng hoặc sai.</h4>\n`;
          partIndex++;
      }
      if (totalSa > 0) {
          partTitles += `  - Tiêu đề Phần ${toRoman(partIndex)}: <h4 style="font-weight: bold; margin-top: 15px;">PHẦN ${toRoman(partIndex)}. Câu trắc nghiệm trả lời ngắn. Thí sinh trả lời từ câu 1 đến câu ${totalSa}.</h4>\n`;
          partIndex++;
      }
      if (totalEssay > 0) {
          partTitles += `  - Tiêu đề Phần ${toRoman(partIndex)}: <h4 style="font-weight: bold; margin-top: 15px;">PHẦN ${toRoman(partIndex)}. Câu hỏi tự luận.</h4>\n`;
      }

      const getPromptForVersion = (versionIndex: number) => {
        let difficultyInstruction = '';
        if (selectedDifficulty === 'Cơ bản') {
            difficultyInstruction = `- ĐỘ KHÓ: Cơ bản. Đề thi hướng tới học sinh đại trà. Các câu hỏi nhận biết và thông hiểu cần rõ ràng, dễ hiểu. Vận dụng ở mức độ cơ bản.
- QUY ĐỊNH CHI TIẾT VỀ ĐỘ DÀI VÀ QUY MÔ CÂU HỎI KHI CHỌN CHẾ ĐỘ CƠ BẢN:
  + Phần I: Câu hỏi trắc nghiệm 4 đáp án 1 lựa chọn:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.
  + Phần II: Câu hỏi trắc nghiệm Đúng/Sai:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.`;
        } else if (selectedDifficulty === 'Nâng cao') {
            difficultyInstruction = `- ĐỘ KHÓ: Nâng cao. Đề thi hướng tới học sinh khá giỏi với độ khó chuẩn xác, phân hóa rõ rệt so với chế độ Cơ bản. Tăng cường các câu hỏi yêu cầu suy luận, phân tích, tổng hợp kiến thức và vận dụng vào các tình huống thực tiễn phức tạp hơn.
- QUY ĐỊNH CHI TIẾT VỀ ĐỘ DÀI VÀ QUY MÔ CÂU HỎI KHI CHỌN CHẾ ĐỘ NÂNG CAO:
  + Phần I: Câu hỏi trắc nghiệm 4 đáp án 1 lựa chọn:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.
  + Phần II: Câu hỏi trắc nghiệm Đúng/Sai:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.
  + BẮT BỘC: Mỗi câu hỏi ở chế độ Nâng cao phải kèm theo lời giải thích chi tiết, rõ ràng cho đáp án đúng/sai.`;
        } else if (selectedDifficulty === 'HSG') {
            difficultyInstruction = `- ĐỘ KHÓ: Học sinh giỏi (HSG). Đề thi dành cho học sinh giỏi xuất sắc, độ phân hóa rất cao và khác biệt hoàn toàn với chế độ Nâng cao. Đòi hỏi tư duy thuật toán sâu sắc, khả năng tối ưu hóa, tư duy phản biện, giải quyết các bài toán hóc búa, chuyên sâu và các tình huống thực tế mang tính thách thức cao.
- QUY ĐỊNH CHI TIẾT VỀ ĐỘ DÀI VÀ QUY MÔ CÂU HỎI KHI CHỌN CHẾ ĐỘ HỌC SINH GIỎI (HSG):
  + Phần I: Câu hỏi trắc nghiệm 4 đáp án 1 lựa chọn:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.
  + Phần II: Câu hỏi trắc nghiệm Đúng/Sai:
    • Mức Biết: độ dài khoảng 1 dòng.
    • Mức Hiểu: độ dài khoảng 1 đến 2 dòng.
    • Mức Vận dụng: độ dài khoảng 2 đến 3 dòng.
  + BẮT BỘC: Mỗi câu hỏi ở chế độ HSG phải có lời giải thích chi tiết chuyên sâu, chỉ rõ bản chất thuật toán/logic và lập luận khoa học dẫn tới đáp án.`;
        }

        let detailExplanationPatternMC = '';
        let detailExplanationPatternTF = '';
        if (selectedDifficulty === 'Nâng cao' || selectedDifficulty === 'HSG') {
            detailExplanationPatternMC = `<br><b><i>Giải thích chi tiết:</i></b> <i>Nội dung giải thích chi tiết (chỉ bắt buộc đối với mức độ Nâng cao và HSG)...</i>`;
            detailExplanationPatternTF = `<br>&nbsp;&nbsp;&nbsp;&nbsp;<b><i>Giải thích chi tiết:</i></b> <i>Nội dung giải thích chi tiết (chỉ bắt buộc đối với mức độ Nâng cao và HSG)...</i>`;
        }

        let chuDe1Instruction = '';
        if (matrixPromptData.includes('Máy tính và xã hội tri thức')) {
            chuDe1Instruction = `
**ĐẶC BIỆT LƯU Ý VỚI CHỦ ĐỀ "Máy tính và xã hội tri thức":**
Bạn PHẢI ưu tiên tạo thật nhiều các bài tập tính toán định lượng (trắc nghiệm và tự luận) dựa theo các dạng bài tập mẫu sau đây:
- ĐỐI VỚI MỨC CƠ BẢN:
  + Dạng 1: Đổi đơn vị lưu trữ (VD: Đổi 2048 KB sang MB). Nhớ: đơn vị nhỏ -> lớn thì chia 1024, lớn -> nhỏ thì nhân 1024.
  + Dạng 2: Đổi đơn vị nhiều bước (VD: Đổi 3 GB sang KB).
  + Dạng 3: Tính số file lưu được trên thiết bị (VD: Thẻ nhớ 2 GB lưu được tối đa bao nhiêu ảnh 2 MB).
  + Dạng 4: Tính thời gian truyền dữ liệu đơn giản (VD: Tải file 80 MB với tốc độ 10 Mbps. Lưu ý đổi MB sang Mbit bằng cách nhân 8, thời gian = dung lượng (Mbit) / tốc độ (Mbps)).
- ĐỐI VỚI MỨC NÂNG CAO:
  + Dạng 1: Tính dung lượng ảnh số (Dung lượng = Rộng x Cao x Số bit màu).
  + Dạng 2: Tính dung lượng file âm thanh (Dung lượng = Thời gian tính bằng giây x Tần số lấy mẫu x Độ sâu bit x Số kênh).
  + Dạng 3: Tốc độ truyền (Tính ngược tốc độ cần thiết Mbps để tải file dung lượng X trong thời gian Y).
  + Dạng 4: Bài toán lưu trữ tổng hợp nhiều loại file và tính lượng dự phòng.
- ĐỐI VỚI MỨC HỌC SINH GIỎI (HSG):
  + Dạng 1: Tính dung lượng video (kết hợp dung lượng hình và âm chưa nén).
  + Dạng 2: Bài toán nén dữ liệu (Tính tỉ lệ nén ví dụ tỉ lệ 3.75:1, hoặc phần trăm tiết kiệm dung lượng).
  + Dạng 3: Bài toán chi phí lưu trữ (So sánh mua ổ cứng vật lý và thuê máy chủ đám mây tính thời gian theo năm).
  + Dạng 4: Bài toán tổng hợp lập kế hoạch hệ thống số (Kết hợp ảnh, video, tài liệu cho nhiều đối tượng, tính dự phòng bằng %).
Hãy sinh số liệu ngẫu nhiên đa dạng cho mỗi đề để không bị trùng lặp kết quả.`;
        }

        return `Bạn là một trợ lý chuyên gia tạo đề kiểm tra môn Tin học (Chương trình GDPT 2018, sách Cánh Diều). Bạn có kinh nghiệm 10 năm liên tiếp bồi dưỡng học sinh giỏi đạt top 3 cấp tỉnh môn Tin học.
Hãy tạo ĐỀ KIỂM TRA PHIÊN BẢN SỐ ${versionIndex + 1}.

**YÊU CẦU QUAN TRỌNG VỀ ĐỘ KHÓ, SỰ KHÁC BIỆT VÀ CHẤT LƯỢNG CÂU HỎI:**
${difficultyInstruction}
${chuDe1Instruction}
- Đây là đề số ${versionIndex + 1} trong bộ đề. Hãy đảm bảo các câu hỏi, các ví dụ, các tình huống thực tế được sử dụng trong đề này PHẢI HOÀN TOÀN KHÁC BIỆT, không trùng lặp với bất kỳ đề nào khác. 
- Các câu hỏi phải có tính SÁNG TẠO CAO, bám sát nội dung bài học nhưng phải được lồng ghép, áp dụng thiết thực vào thực tiễn cuộc sống. TUYỆT ĐỐI KHÔNG sao chép (copy) những câu hỏi một cách máy móc từ các nguồn đã có sẵn trên không gian mạng.
- Hãy sáng tạo các câu hỏi mới dựa trên cùng một ma trận kiến thức.
- TUYỆT ĐỐI KHÔNG tạo các câu hỏi liên quan đến thư viện \`time\` (như \`import time\`, \`time.sleep()\`, v.v.).

**YÊU CẦU VỀ DẠNG THỨC VÀ MỨC ĐỘ NHẬN THỨC (Theo chuẩn định dạng đề thi mới 2026):**
1. Dạng thức 1 (Câu hỏi trắc nghiệm nhiều lựa chọn - MCQ):
   - Mỗi câu có 4 phương án A, B, C, D, chỉ có 1 phương án đúng.
   - Kỹ Thuật Xây Dựng Câu Hỏi (Trắc Nghiệm 4 Lựa Chọn): Phải đảm bảo quy chuẩn nghiêm ngặt về tính đồng nhất ngữ pháp, độ dài số từ tương đồng, và từ liên kết dẫn dắt.
     + Độ Dài Tương Đồng: Số từ của 4 đáp án A, B, C, D phải xấp xỉ nhau (chênh lệch không quá 2-3 từ). Tránh trường hợp đáp án đúng quá dài và chi tiết so với các phương án nhiễu.
     + Song Hành Ngữ Pháp: Tất cả các phương án phải bắt đầu cùng loại từ (cùng là động từ hành vi: Xây dựng..., Tư vấn..., Thiết lập..., Nghiên cứu... hoặc cùng là danh từ).
     + Cấu Trúc Câu Dẫn Chuẩn: Phần dẫn gồm đầy đủ Chủ ngữ + Vị ngữ. Dùng cụm từ neo như "trong hệ thống nào sau đây?", "công việc chính nào sau đây?" để liên kết trực tiếp tới các đáp án. Không dùng "Tất cả đều đúng/sai".
2. Dạng thức 2 (Câu hỏi trắc nghiệm Đúng/Sai):
   - Kỹ Thuật Tạo Câu Hỏi Trắc Nghiệm Đúng/Sai Từ Ngữ Cảnh: Câu hỏi gồm 1 Đoạn văn Ngữ cảnh thực tế (3-5 câu mô tả tình huống kỹ thuật/đời sống) và 4 Lệnh hỏi độc lập a, b, c, d. Kỹ thuật cốt lõi là sử dụng "Từ liên kết" (Anchor words) gắn chặt lệnh hỏi với bối cảnh và nâng dần cấp độ tư duy từ Biết -> Hiểu -> Vận dụng.
   - Phần dẫn (Ngữ cảnh): Đưa ra một tình huống thực tiễn hoặc giả định, ví dụ mô tả một hệ thống hay một dự án thực tế. Câu cuối của đoạn dẫn thường là "Sau khi xem xét, một số nhận định sau được đưa ra:" hoặc tương tự. Hạn chế thông tin nhiễu/ẩn.
   - Kỹ thuật triển khai 4 Ý Lệnh hỏi: Gồm 4 ý a, b, c, d phân bố đủ 3 mức độ nhận thức (1 Biết, 1 Hiểu, 2 Vận dụng). Mỗi ý là một phát biểu để học sinh chọn Đúng hoặc Sai, phải là lệnh đơn trị.
     + Ý mức Biết: Sử dụng "Từ liên kết" trực tiếp với khái niệm trong ngữ cảnh -> Kiểm tra định nghĩa, phân loại cơ bản.
     + Ý mức Hiểu: Sử dụng "Từ liên kết" với thông số, đặc điểm trong ngữ cảnh -> Kiểm tra hiểu biết về tính năng, cách thức hoạt động.
     + Ý mức Vận dụng: Sử dụng "Từ liên kết" kết hợp với tình huống phát sinh hoặc yêu cầu giải quyết vấn đề mới dựa trên ngữ cảnh đó -> Đưa ra giải pháp đúng/sai.
3. Mức độ nhận thức:
   - Mức Biết: Nhận dạng, tái hiện tri thức (Ví dụ: "Phát biểu nào sau đây nêu đúng...").
   - Mức Hiểu: Giải thích, làm rõ bản chất, phân tích, so sánh (Ví dụ: "Phương án nào giải thích đúng...").
   - Mức Vận dụng: Áp dụng tri thức để giải quyết vấn đề trong tình huống cụ thể (tính quá trình và tính kết quả).

**YÊU CẦU VỀ ĐỊNH DẠNG (ĐỂ COPY SANG WORD KHÔNG LỖI):**
- ĐẦU RA PHẢI LÀ MÃ HTML NGUYÊN BẢN. Tuyệt đối không dùng Markdown (không dùng **, ##, [ ]).
- Sử dụng font Times New Roman, size 13pt.
- Đánh số câu hỏi: Bắt đầu lại từ Câu 1 cho mỗi PHẦN (Phần I có Câu 1, 2... Phần II cũng bắt đầu lại từ Câu 1, 2...).
- Cấu trúc HTML:
  - Bao quanh bằng: <div style="font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5;">
  - Tiêu đề: <h3 style="text-align: center; font-weight: bold;">ĐỀ KIỂM TRA HỌC KỲ - MÔN TIN HỌC LỚP ${selectedGrade} (ĐỀ SỐ ${versionIndex + 1})</h3>
${partTitles}  - Câu trắc nghiệm nhiều lựa chọn: <div style="margin-bottom: 15px;"><b>Câu 1:</b> (B) Nội dung...<br>A. ...<br><u>B.</u> Đáp án đúng (Gạch chân chữ cái đầu)<br>C. ...<br>D. ...${detailExplanationPatternMC}</div>
  - Câu trắc nghiệm đúng sai: <div style="margin-bottom: 15px;"><b>Câu 1:</b> Nội dung câu hỏi...<br><u>a)</u> Nội dung ý a (Nếu ý này ĐÚNG thì gạch chân chữ a)).${detailExplanationPatternTF}<br>b) Nội dung ý b (Nếu ý này SAI thì KHÔNG gạch chân).${detailExplanationPatternTF}<br><u>c)</u> Nội dung ý c.${detailExplanationPatternTF}<br>d) Nội dung ý d.${detailExplanationPatternTF}</div>
  - Câu trắc nghiệm trả lời ngắn: <div style="margin-bottom: 15px;"><b>Câu 1:</b> Nội dung câu hỏi...<br><b>Đáp án:</b> <u>Nội dung đáp án</u></div>
  - Câu hỏi tự luận: <div style="margin-bottom: 15px;"><b>Câu X:</b> (VD) Nội dung bài tập...</div>

**MA TRẬN KIẾN THỨC:**
${matrixPromptData}

Hãy bắt đầu tạo mã HTML cho ĐỀ SỐ ${versionIndex + 1}.`;
      };

      const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
      const generatedContents: string[] = [];
      for (let i = 0; i < numberOfTestsToGenerate; i++) {
        let success = false;
        let attempts = 0;
        let responseText = "";
        while (!success && attempts < 4) {
          try {
            const response = await ai.models.generateContent({
              model: 'gemini-3.6-flash',
              contents: getPromptForVersion(i),
            });
            responseText = response.text || "";
            success = true;
          } catch (error: any) {
            attempts++;
            const errorStr = JSON.stringify(error) + String(error);
            if ((errorStr.includes('429') || errorStr.includes('RESOURCE_EXHAUSTED')) && attempts < 4) {
              console.warn(`Rate limit hit on test ${i + 1}, retrying attempt ${attempts + 1}...`);
              await delay(3000 * attempts); // Exponential backoff: 3s, 6s, 9s
            } else {
              throw error;
            }
          }
        }
        generatedContents.push(responseText);
        if (i < numberOfTestsToGenerate - 1) {
            await delay(2000);
        }
      }

      setGeneratedTests(generatedContents);
      setGeneratedEnglishTests(new Array(generatedContents.length).fill(null));
      setCurrentTestIndex(0);
      setDisplayLanguage('vi');

    } catch (error) {
      console.error("Error generating test:", error);
      setGenerationError("Đã có lỗi xảy ra. Vui lòng thử lại.");
    } finally { setIsGeneratingTest(false); }
  };

  const handleTranslateTest = async () => {
    if (generatedTests.length === 0) return;
    const currentTestContent = generatedTests[currentTestIndex];
    if (!currentTestContent) return;
    setIsTranslating(true);
    setGenerationError(null);
    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const translationPrompt = `Hãy dịch đề kiểm tra sau sang Tiếng Anh. Giữ nguyên định dạng HTML, thẻ <b>, <u>, <div>. 
        Đầu ra là mã HTML. Đừng dùng Markdown.
        --- HTML CẦN DỊCH ---
        ${currentTestContent}`;
        let success = false;
        let attempts = 0;
        let responseText = "";
        const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
        
        while (!success && attempts < 4) {
          try {
            const response = await ai.models.generateContent({ model: 'gemini-3.6-flash', contents: translationPrompt });
            responseText = response.text || "";
            success = true;
          } catch (error: any) {
            attempts++;
            const errorStr = JSON.stringify(error) + String(error);
            if ((errorStr.includes('429') || errorStr.includes('RESOURCE_EXHAUSTED')) && attempts < 4) {
              console.warn(`Rate limit hit on translation, retrying attempt ${attempts + 1}...`);
              await delay(3000 * attempts);
            } else {
              throw error;
            }
          }
        }

        const newEnglishTests = [...generatedEnglishTests];
        newEnglishTests[currentTestIndex] = responseText;
        setGeneratedEnglishTests(newEnglishTests);
        setDisplayLanguage('en');
    } catch (error) {
        setGenerationError("Lỗi dịch đề.");
    } finally { setIsTranslating(false); }
  };

  const handleBackToMatrix = () => {
    setGeneratedTests([]); setGeneratedEnglishTests([]); setCurrentTestIndex(0);
    setGenerationError(null); setDisplayLanguage('vi');
  };

  const handleExportToDocx = async () => {
      if (generatedTests.length === 0 || !selectedGrade) return;
      setIsGeneratingDocx(true);
      try {
        const currentTestContent = displayLanguage === 'en' ? generatedEnglishTests[currentTestIndex] : generatedTests[currentTestIndex];
        if (!currentTestContent) return;

        const htmlString = `<!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>Đề Kiểm Tra</title>
            <style>
                body { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5; color: black; }
                b { font-weight: bold; }
                u { text-decoration: underline; }
                h3 { font-size: 16pt; font-weight: bold; text-align: center; margin-bottom: 20px; }
                h4 { font-size: 14pt; font-weight: bold; margin-top: 15px; margin-bottom: 10px; }
                div, p { margin-bottom: 12px; }
            </style>
        </head>
        <body>
            ${currentTestContent}
        </body>
        </html>`;

        const blob = await asBlob(htmlString, { orientation: 'portrait', margins: { top: 720, right: 720, bottom: 720, left: 720 } });
        saveAs(blob as Blob, `De_Kiem_Tra_${currentTestIndex + 1}.docx`);
      } catch (error) { setGenerationError("Lỗi tạo DOCX."); }
      finally { setIsGeneratingDocx(false); }
  };
  
  if (!isAuthenticated) return <LoginScreen onLoginSuccess={handleLoginSuccess} />;

  if (generatedTests.length > 0) {
    const currentTestContent = displayLanguage === 'en' ? generatedEnglishTests[currentTestIndex] : generatedTests[currentTestIndex];
    return (
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <style>{`
            .test-content-render { font-family: 'Times New Roman', serif; font-size: 13pt; line-height: 1.5; color: black; }
            .test-content-render b { font-weight: bold; }
            .test-content-render u { text-decoration: underline; }
            .test-content-render h3 { font-size: 16pt; font-weight: bold; text-align: center; margin-bottom: 20px; }
            .test-content-render h4 { font-size: 14pt; font-weight: bold; margin-top: 15px; margin-bottom: 10px; }
            .test-content-render div, .test-content-render p { margin-bottom: 12px; }
        `}</style>
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
          <header className="mb-6 flex flex-col gap-4">
             <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-800">Đề kiểm tra tham khảo</h1>
                <button onClick={handleBackToMatrix} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Quay lại Ma trận</button>
            </div>
            <div className="flex space-x-2 overflow-x-auto border-b pb-2">
                {generatedTests.map((_, index) => (
                    <button key={index} onClick={() => { setCurrentTestIndex(index); setDisplayLanguage('vi'); }}
                        className={`px-4 py-2 rounded-t-lg font-semibold ${currentTestIndex === index ? 'bg-blue-100 text-blue-800 border-b-2 border-blue-600' : 'bg-gray-50 text-gray-600'}`}>
                        Đề {index + 1}
                    </button>
                ))}
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={handleTranslateTest} className="px-4 py-2 bg-purple-600 text-white rounded-lg">{displayLanguage === 'vi' ? 'Dịch sang Tiếng Anh' : 'Xem đề Tiếng Việt'}</button>
              <button onClick={handleExportToDocx} className="px-4 py-2 bg-teal-600 text-white rounded-lg">
                {isGeneratingDocx ? 'Đang tạo...' : 'Tải DOCX'}
              </button>
            </div>
          </header>
          <main className="printable-content bg-white p-10 border shadow-sm select-all">
             <div className="test-content-render" dangerouslySetInnerHTML={{ __html: currentTestContent || "" }}></div>
          </main>
          <p className="mt-4 text-sm text-gray-500 italic text-center">* Mẹo: Bạn có thể Bôi đen toàn bộ nội dung đề thi trên và Paste vào Microsoft Word. Định dạng sẽ được giữ nguyên.</p>
        </div>
      </div>
    );
  }

  if (!matrixData || !matrixTotals || !scoreConfig || !selectedGrade) return <SelectionScreen onGenerate={handleGenerateMatrix} />;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
       {isPasswordModalOpen && <PasswordModal onClose={() => setIsPasswordModalOpen(false)} onSave={handlePasswordChange} />}
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg p-6">
        <header className="text-center mb-6">
          <h1 className="text-2xl font-bold text-blue-800">MA TRẬN ĐỀ KIỂM TRA ĐỊNH KỲ LỚP {selectedGrade}</h1>
          <p className="text-gray-500">Sách: Cánh diều (Công văn 7991)</p>
        </header>
        <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
           <button onClick={handleBackToSelection} className="px-4 py-2 bg-gray-500 text-white rounded-lg">Quay lại</button>
           <div className="flex items-center gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-lg border">
                  <span className="text-sm font-semibold px-2">Số lượng đề:</span>
                  <select value={numberOfTestsToGenerate} onChange={(e) => setNumberOfTestsToGenerate(Number(e.target.value))} className="bg-white border rounded p-1">
                      {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
              </div>
              <button onClick={handleGenerateTest} disabled={isGeneratingTest} className="px-4 py-2 bg-yellow-500 text-white rounded-lg font-bold">
                {isGeneratingTest ? `Đang tạo ${numberOfTestsToGenerate} đề...` : 'Tạo Đề kiểm tra'}
              </button>
              <button onClick={handleExportSpecification} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Tải Bản đặc tả</button>
              <button onClick={handleExportToExcel} className="px-4 py-2 bg-green-600 text-white rounded-lg">Tải Ma trận</button>
            </div>
        </div>
        <main><ExamMatrixTable data={matrixData} totals={matrixTotals} scoreConfig={scoreConfig} onCellChange={handleMatrixCellChange} /></main>
      </div>
    </div>
  );
};

export default App;
