'use client';

import { loveLetters } from '@/data/letters';
import { useState } from 'react';

export default function Home() {
  // Sort letters from latest to oldest
  const sortedLetters = [...loveLetters].sort((a, b) => b.timestamp - a.timestamp);
  const [currentLetterIndex, setCurrentLetterIndex] = useState(0);
  const [isReading, setIsReading] = useState(false);

  const currentLetter = sortedLetters[currentLetterIndex];
  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('vi-VN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const nextLetter = () => {
    if (currentLetterIndex < sortedLetters.length - 1) {
      setCurrentLetterIndex(currentLetterIndex + 1);
    }
  };

  const prevLetter = () => {
    if (currentLetterIndex > 0) {
      setCurrentLetterIndex(currentLetterIndex - 1);
    }
  };

  const openLetter = () => {
    setIsReading(true);
  };

  const closeLetter = () => {
    setIsReading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      {/* Simple Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-yellow-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-yellow-600">
              💕 Thư Tình
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {currentLetterIndex + 1} / {sortedLetters.length}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Timeline Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-4 sticky top-24">
              <h2 className="text-sm font-semibold text-gray-800 mb-3 text-center">
                💕 Dòng Thời Gian
              </h2>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sortedLetters.map((letter, index) => (
                  <div key={letter.id} className="relative">
                    {/* Timeline line */}
                    {index < sortedLetters.length - 1 && (
                      <div className="absolute left-3 top-6 w-0.5 h-4 bg-yellow-300" />
                    )}

                    <button
                      onClick={() => setCurrentLetterIndex(index)}
                      className={`w-full text-left p-2 rounded-md transition-all duration-200 text-xs ${currentLetterIndex === index
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'hover:bg-gray-50 text-gray-600'
                        }`}
                    >
                      <div className="flex items-center space-x-2">
                        {/* Timeline dot */}
                        <div className={`w-2 h-2 rounded-full ${currentLetterIndex === index
                          ? 'bg-yellow-500'
                          : 'bg-gray-300'
                          }`} />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="font-medium truncate">
                              {letter.title}
                            </h3>
                            <span className="text-xs opacity-75">
                              {new Date(letter.timestamp).toLocaleDateString('vi-VN', {
                                month: 'short',
                                day: 'numeric'
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-2 border-t border-gray-200 text-center">
                <p className="text-xs text-gray-500">
                  {sortedLetters.length} thư 💌
                </p>
              </div>
            </div>
          </div>

          {/* Letter Stack */}
          <div className="lg:col-span-3">
            <div className="relative">
              {/* Background letters (stack effect) */}
              {sortedLetters.slice(0, 3).map((letter, index) => {
                if (index === currentLetterIndex) return null;

                const offset = index < currentLetterIndex ?
                  (currentLetterIndex - index) * 4 :
                  (index - currentLetterIndex) * 4;

                return (
                  <div
                    key={letter.id}
                    className="absolute inset-0 bg-white rounded-lg shadow-lg border border-gray-200"
                    style={{
                      transform: `translateY(${offset}px) translateX(${offset}px)`,
                      zIndex: 10 - index,
                      opacity: 0.7 - (index * 0.2)
                    }}
                  >
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">💌</span>
                          <h3 className="font-semibold text-gray-800 text-sm">
                            {letter.title}
                          </h3>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(letter.timestamp).toLocaleDateString('vi-VN', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      <p className="text-gray-600 text-xs line-clamp-3">
                        {letter.content}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Current letter */}
              {currentLetter && (
                <div className="relative bg-white rounded-lg shadow-xl border border-gray-200 z-20">
                  <div className="p-6">
                    {/* Letter Header */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">💌</span>
                        <div>
                          <h2 className="text-lg font-bold text-gray-800">
                            {currentLetter.title}
                          </h2>
                          <p className="text-sm text-gray-600">
                            {formatDate(currentLetter.timestamp)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Letter Content Preview */}
                    <div className="mb-6">
                      <p className="text-gray-700 leading-relaxed line-clamp-4 whitespace-pre-wrap">
                        {currentLetter.content}
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <button
                        onClick={openLetter}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Đọc Thư
                      </button>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={prevLetter}
                          disabled={currentLetterIndex === 0}
                          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          ←
                        </button>
                        <span className="text-sm text-gray-500 px-2">
                          {currentLetterIndex + 1} / {sortedLetters.length}
                        </span>
                        <button
                          onClick={nextLetter}
                          disabled={currentLetterIndex === sortedLetters.length - 1}
                          className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Letter Reading Modal - Full Screen */}
      {isReading && currentLetter && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col">
          {/* Full Screen Header */}
          <div className="bg-white border-b border-gray-200 p-6">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {currentLetter.title}
                  </h2>
                  <p className="text-sm text-gray-600 mt-1">
                    {formatDate(currentLetter.timestamp)}
                  </p>
                </div>
                <button
                  onClick={closeLetter}
                  className="text-gray-500 hover:text-gray-700 text-2xl p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>

          {/* Full Screen Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="max-w-3xl mx-auto p-8">
              <div className="prose prose-lg max-w-none">
                <div className="text-gray-700 leading-relaxed text-lg whitespace-pre-wrap space-y-4">
                  {currentLetter.content.split('\n').map((paragraph, index) => (
                    paragraph.trim() ? (
                      <p key={index} className="mb-4 text-justify">
                        {paragraph.trim()}
                      </p>
                    ) : (
                      <br key={index} />
                    )
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Simple Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-yellow-200 mt-8">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Được tạo ra với 💕
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
