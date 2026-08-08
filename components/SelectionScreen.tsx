import React, { useState, useMemo } from 'react';
import { allGradesData } from '../constants/matrixData';
import { ScoreConfig } from '../types';

interface SelectionScreenProps {
  onGenerate: (selectedLessons: string[], scoreConfig: ScoreConfig, selectedGrade: string, difficulty: string) => void;
}

const SelectionScreen: React.FC<SelectionScreenProps> = ({ onGenerate }) => {
  const [selectedGrades, setSelectedGrades] = useState<string[]>(['10']);
  const [selectedLessons, setSelectedLessons] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState<string>('Cơ bản');
  const [scoreConfig, setScoreConfig] = useState<ScoreConfig>({
    mc: 6.0,
    tf: 4.0,
    sa: 0.0,
    essay: 0.0,
  });

  const currentCurriculum = useMemo(() => {
     let temp: any[] = [];
     if (selectedGrades.includes('10')) {
         temp = [...temp, ...allGradesData['10'].map(t => ({...t, topicName: `[Lớp 10] ${t.topicName}`}))];
     }
     if (selectedGrades.includes('11')) {
         temp = [...temp, ...allGradesData['11'].map(t => ({...t, topicName: `[Lớp 11] ${t.topicName}`}))];
     }
     if (selectedGrades.includes('12')) {
         temp = [...temp, ...allGradesData['12'].map(t => ({...t, topicName: `[Lớp 12] ${t.topicName}`}))];
     }
     return temp;
  }, [selectedGrades]);

  const allLessonNames = useMemo(() => 
    currentCurriculum.flatMap(topic => topic.units.map(unit => unit.name)), 
    [currentCurriculum]
  );
  
  const handleGradeChange = (grade: string) => {
    setSelectedGrades(prev => 
        prev.includes(grade) ? prev.filter(g => g !== grade) : [...prev, grade]
    );
  };

  const handleCheckboxChange = (lessonName: string) => {
    setSelectedLessons(prevSelected =>
      prevSelected.includes(lessonName)
        ? prevSelected.filter(name => name !== lessonName)
        : [...prevSelected, lessonName]
    );
  };

  const handleSelectAll = () => {
    setSelectedLessons(allLessonNames);
  };

  const handleDeselectAll = () => {
    setSelectedLessons([]);
  };

  const handleDifficultyChange = (level: string) => {
    setDifficulty(level);
    if (level === 'Cơ bản') {
      setScoreConfig({ mc: 6.0, tf: 4.0, sa: 0.0, essay: 0.0 });
    } else if (level === 'Nâng cao' || level === 'HSG') {
      setScoreConfig({ mc: 15.0, tf: 5.0, sa: 0.0, essay: 0.0 });
    }
  };
  
  const handleScoreChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setScoreConfig(prevConfig => ({
      ...prevConfig,
      [name]: value === '' ? 0 : parseFloat(value),
    }));
  };
  
  const totalScore = useMemo(() => {
    return (scoreConfig.mc || 0) + (scoreConfig.tf || 0) + (scoreConfig.sa || 0) + (scoreConfig.essay || 0);
  }, [scoreConfig]);

  const targetTotal = useMemo(() => {
    return difficulty === 'Cơ bản' ? 10 : 20;
  }, [difficulty]);


  const handleSubmit = () => {
    if (selectedGrades.length === 0) {
        alert("Vui lòng chọn ít nhất một khối lớp.");
        return;
    }
    if (selectedLessons.length === 0) {
      alert("Vui lòng chọn ít nhất một bài học để tạo ma trận.");
      return;
    }
    if (totalScore !== targetTotal) {
        alert(`Tổng số điểm cho chế độ ${difficulty} phải bằng ${targetTotal}. Hiện tại là ${totalScore.toFixed(2)}.`);
        return;
    }
    const gradeStr = selectedGrades.length > 1 ? selectedGrades.sort().join(', ') : selectedGrades[0];
    onGenerate(selectedLessons, scoreConfig, gradeStr, difficulty);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full mx-auto bg-white rounded-lg shadow-2xl p-6 sm:p-8">
        <header className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-blue-800">
            Tùy chỉnh Ma trận Đề kiểm tra
          </h1>
          <p className="text-lg text-gray-700 mt-2">Chọn khối lớp, các bài học, phân bổ điểm và độ khó</p>
        </header>

        <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">1. Chọn khối lớp</h2>
            <div className="flex justify-center gap-4">
                {['10', '11', '12'].map(grade => (
                    <button 
                        key={grade}
                        onClick={() => handleGradeChange(grade)}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${selectedGrades.includes(grade) ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    >
                        Tin học {grade}
                    </button>
                ))}
            </div>
        </div>


        <div className="mb-8 p-4 border border-gray-300 rounded-lg bg-gray-50">
            <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">2. Phân bổ điểm</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                    <label htmlFor="mc" className="block text-sm font-medium text-gray-700">TNKQ: Nhiều lựa chọn</label>
                    <input type="number" name="mc" id="mc" value={scoreConfig.mc} onChange={handleScoreChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" step="0.25" min="0"/>
                </div>
                <div>
                    <label htmlFor="tf" className="block text-sm font-medium text-gray-700">TNKQ: Đúng - Sai</label>
                    <input type="number" name="tf" id="tf" value={scoreConfig.tf} onChange={handleScoreChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" step="0.25" min="0"/>
                </div>
                 <div>
                    <label htmlFor="sa" className="block text-sm font-medium text-gray-700">TNKQ: Trả lời ngắn</label>
                    <input type="number" name="sa" id="sa" value={scoreConfig.sa} onChange={handleScoreChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2" step="0.25" min="0"/>
                </div>
            </div>
            <div className={`mt-4 text-center font-bold text-lg ${totalScore === targetTotal ? 'text-green-600' : 'text-red-600'}`}>
                Tổng điểm: {totalScore.toFixed(2)} / {targetTotal}
            </div>
        </div>

        <div className="mb-8">
            <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">3. Chọn bài học</h2>
            <div className="flex justify-center gap-4 mb-6">
              <button
                onClick={handleSelectAll}
                className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-200"
              >
                Chọn tất cả
              </button>
              <button
                onClick={handleDeselectAll}
                className="px-4 py-2 bg-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-75 transition duration-200"
              >
                Bỏ chọn tất cả
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto border border-gray-300 rounded-lg p-4 space-y-4 bg-gray-50">
              {currentCurriculum.map((topic, topicIndex) => (
                <fieldset key={topicIndex}>
                  <legend className="w-full px-2 text-lg font-bold text-blue-800 mb-2 border-b border-gray-200 pb-1">
                    {topic.topicName}
                  </legend>
                  <div className="space-y-2 pl-4">
                    {topic.units.map((unit, unitIndex) => (
                      <div key={unitIndex} className="flex items-center">
                        <input
                          type="checkbox"
                          id={`lesson-${topicIndex}-${unitIndex}`}
                          value={unit.name}
                          checked={selectedLessons.includes(unit.name)}
                          onChange={() => handleCheckboxChange(unit.name)}
                          className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                        />
                        <label 
                          htmlFor={`lesson-${topicIndex}-${unitIndex}`} 
                          className="ml-3 block text-sm font-medium text-gray-800 cursor-pointer hover:text-blue-600"
                        >
                          {unit.name}
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>
              ))}
            </div>
        </div>

        <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">4. Chọn độ khó</h2>
            <div className="flex justify-center gap-4">
                {['Cơ bản', 'Nâng cao', 'HSG'].map(level => (
                    <button 
                        key={level}
                        onClick={() => handleDifficultyChange(level)}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-200 ${difficulty === level ? 'bg-orange-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                    >
                        {level}
                    </button>
                ))}
            </div>
            {difficulty === 'Cơ bản' && (
              <div className="mt-4 p-4 bg-orange-50 border border-orange-200 rounded-lg text-sm text-gray-700 max-w-2xl mx-auto">
                <p className="font-bold text-orange-900 mb-2">Quy định chế độ Cơ bản (Học sinh đại trà):</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><b>Phân bổ điểm:</b> 6 điểm TNKQ - 4 điểm Đúng/Sai (Tổng 10/10 điểm).</li>
                  <li><b>Phần I (Trắc nghiệm 4 đáp án 1 lựa chọn):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                  <li><b>Phần II (Trắc nghiệm Đúng/Sai):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                </ul>
              </div>
            )}
            {difficulty === 'Nâng cao' && (
              <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg text-sm text-gray-700 max-w-2xl mx-auto">
                <p className="font-bold text-purple-900 mb-2">Quy định chế độ Nâng cao (Học sinh khá giỏi):</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><b>Phân bổ điểm:</b> 15 điểm TNKQ - 5 điểm Đúng/Sai (Tổng 20/20 điểm).</li>
                  <li><b>Độ khó & Phân hóa:</b> Yêu cầu tư duy suy luận, phân tích, tổng hợp và ứng dụng thực tiễn phức tạp hơn.</li>
                  <li><b>Phần I (Trắc nghiệm 4 đáp án 1 lựa chọn):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                  <li><b>Phần II (Trắc nghiệm Đúng/Sai):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                  <li><b>Lời giải thích:</b> Kèm theo lời giải thích chi tiết cho từng câu hỏi.</li>
                </ul>
              </div>
            )}
            {difficulty === 'HSG' && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-sm text-gray-700 max-w-2xl mx-auto">
                <p className="font-bold text-red-900 mb-2">Quy định chế độ HSG (Học sinh giỏi xuất sắc):</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><b>Phân bổ điểm:</b> 15 điểm TNKQ - 5 điểm Đúng/Sai (Tổng 20/20 điểm).</li>
                  <li><b>Độ khó & Phân hóa:</b> Độ phân hóa cực cao, yêu cầu tư duy thuật toán sâu sắc, tối ưu hóa và bài toán hóc búa/chuyên sâu.</li>
                  <li><b>Phần I (Trắc nghiệm 4 đáp án 1 lựa chọn):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                  <li><b>Phần II (Trắc nghiệm Đúng/Sai):</b> Mức Biết (1 dòng); Mức Hiểu (1 đến 2 dòng); Mức Vận dụng (2 đến 3 dòng).</li>
                  <li><b>Lời giải thích:</b> Bắt buộc có lời giải thích chi tiết chuyên sâu, phân tích lập luận logic/thuật toán.</li>
                </ul>
              </div>
            )}
        </div>


        <div className="mt-8 text-center">
          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto px-8 py-3 bg-green-600 text-white font-bold text-lg rounded-lg shadow-xl hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition duration-200"
            aria-label="Tạo ma trận từ các bài học đã chọn"
          >
            Tạo ma trận
          </button>
        </div>

      </div>
    </div>
  );
};

export default SelectionScreen;
