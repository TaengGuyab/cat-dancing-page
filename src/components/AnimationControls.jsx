function AnimationControls({ isAnimating, animationSpeed, onToggle, onSpeedChange }) {
  const speeds = [
    { value: 'slow', label: '느리게' },
    { value: 'normal', label: '보통' },
    { value: 'fast', label: '빠르게' }
  ]

  return (
    <div className="animation-controls">
      <button onClick={onToggle} className="dance-button primary">
        {isAnimating ? '⏸️ 춤 멈추기' : '▶️ 춤 시작하기'}
      </button>

      <div className="speed-controls">
        <span className="speed-label">속도 조절:</span>
        {speeds.map((speed) => (
          <button
            key={speed.value}
            onClick={() => onSpeedChange(speed.value)}
            className={`speed-button ${animationSpeed === speed.value ? 'active' : ''}`}
          >
            {speed.label}
          </button>
        ))}
      </div>

      <div className="keyboard-hint">
        <p>💡 스페이스바를 눌러서도 애니메이션을 제어할 수 있어요!</p>
      </div>
    </div>
  )
}

export default AnimationControls