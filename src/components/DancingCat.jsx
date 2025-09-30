import catImage from '../assets/images/cat.svg'
import AnimationControls from './AnimationControls'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/animations.css'

function DancingCat() {
  const { isAnimating, animationSpeed, toggleAnimation, changeSpeed } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div className={`dancing-cat ${isAnimating ? 'animate' : ''} speed-${animationSpeed}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        animationSpeed={animationSpeed}
        onToggle={toggleAnimation}
        onSpeedChange={changeSpeed}
      />

      <div className="fun-text">
        <p>
          {isAnimating
            ? `🎵 고양이가 ${animationSpeed === 'slow' ? '천천히' : animationSpeed === 'fast' ? '신나게' : '즐겁게'} 춤을 추고 있어요! 🎵`
            : '😴 고양이가 쉬고 있어요 😴'
          }
        </p>
      </div>
    </div>
  )
}

export default DancingCat