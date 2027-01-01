import styled, { keyframes } from "styled-components";
import { useEffect, useRef, useState } from "react";

// The XP amount received from the parent component.
interface QuestXpDistributionProps {
  availableXp: number;
  inProgressXp: number;
  completedXp: number;
}

type SegmentColor = "xp" | "info" | "gold";

// Represents a segment's XP amount and its position
// along the bar, measured in percentages from 0 to 100
interface XpSegment {
  xp: number;
  start: number;
  end: number;
}

interface ParticleBurst {
  id: number;
  color: SegmentColor;
}

interface ParticleConfig {
  id: number;
  size: number;
  offsetX: number;
  offsetY: number;
  delay: number;
}

// Temporary particle configurations for testing.
const particleConfigs: ParticleConfig[] = [
  { id: 1, size: 14, offsetX: 0, offsetY: -24, delay: 0 },
  { id: 2, size: 8, offsetX: -24, offsetY: -32, delay: 100 },
  { id: 3, size: 10, offsetX: 28, offsetY: -24, delay: 180 },
  { id: 4, size: 6, offsetX: -32, offsetY: 24, delay: 260 },
  { id: 5, size: 9, offsetX: 24, offsetY: 32, delay: 340 },
];

// Convers an XP amount into percentage of the total.
// Returns 0 for an empty bar to avoid division by zero.
function getPercentage(value: number, total: number): number {
  return total === 0 ? 0 : (value / total) * 100;
}

// Detects which boundaries have moved outwards.
function getGrowingEdges(
  previousStart: number,
  previousEnd: number,
  currentStart: number,
  currentEnd: number,
) {
  return {
    // A smaller start position means movement to the left
    left: previousStart - currentStart > 0.0001,

    // A larger end position means movement to the right.
    right: currentEnd - previousEnd > 0.0001,
  };
}

// Creates a snapshot of all three segments,
// including their XP amount and boundary position
function getXpSegments(
  availableXp: number,
  inProgressXp: number,
  completedXp: number,
) {
  const totalXp = availableXp + inProgressXp + completedXp;

  // Available begins at 0%, so its width is also
  // the position of its right boundary
  const availableEnd = getPercentage(availableXp, totalXp);

  // In Progress begins where Available ends.
  // Their combines XP determines its right boundary.
  const inProgressEnd = getPercentage(availableXp + inProgressXp, totalXp);

  return {
    available: {
      xp: availableXp,
      start: 0,
      end: availableEnd,
    },
    inProgress: {
      xp: inProgressXp,
      start: availableEnd,
      end: inProgressEnd,
    },
    completed: {
      xp: completedXp,
      start: inProgressEnd,

      // Completed is the final segment and ends at 100%,
      // unless the entire bar is empty
      end: totalXp === 0 ? 0 : 100,
    },
  };
}

// Determines whether a segment should emit sparkles
// and which of its boundaries should emit them
function getSparkleEdges(previous: XpSegment, current: XpSegment) {
  // Calculate the visual width of each snapshot.
  const previousWidth = previous.end - previous.start;
  const currentWidth = current.end - current.start;

  // Only celebrate when both conditions are met:
  // 1. The segment gained XP.
  // 2. The segment became visually wider.
  //
  // Otherwise, neither boundary should emit sparkles.
  if (current.xp <= previous.xp || currentWidth <= previousWidth + 0.0001) {
    return { left: false, right: false };
  }

  // Both conditions passed.
  // Determine which boundaries expanded outwards.
  return getGrowingEdges(
    previous.start,
    previous.end,
    current.start,
    current.end,
  );
}

function createNextBurst(
  previous: ParticleBurst | null,
  color: SegmentColor,
): ParticleBurst {
  return {
    id: (previous?.id ?? 0) + 1,
    color,
  };
}

export function QuestXpDistribution({
  availableXp,
  inProgressXp,
  completedXp,
}: QuestXpDistributionProps) {
  const [firstBurst, setFirstBurst] = useState<ParticleBurst | null>(null);
  const [secondBurst, setSecondBurst] = useState<ParticleBurst | null>(null);
  const [thirdBurst, setThirdBurst] = useState<ParticleBurst | null>(null);

  // Remember the previous XP distributions between renders.
  // Initially, this contains the same values as our props,
  // preventing sparkles from triggering on initial mount.
  const previousSegments = useRef(
    getXpSegments(availableXp, inProgressXp, completedXp),
  );

  // Calculate the values used to render the bar.
  const totalXp = availableXp + inProgressXp + completedXp;

  const availablePercentage = getPercentage(availableXp, totalXp);
  const inProgressPercentage = getPercentage(inProgressXp, totalXp);
  const completedPercentage = getPercentage(completedXp, totalXp);

  const segments = getXpSegments(availableXp, inProgressXp, completedXp);

  // Compare distributions after React commits an update
  // whenever one of the XP amounts changes.
  useEffect(() => {
    // Create a snapshot using the latest XP values.
    const currentSegments = getXpSegments(
      availableXp,
      inProgressXp,
      completedXp,
    );

    // Retrieve the snapshot from the previous update.
    const previous = previousSegments.current;

    // Determine which edges should emit sparkles
    // for each of the three segments.
    const availableEdges = getSparkleEdges(
      previous.available,
      currentSegments.available,
    );

    const inProgressEdges = getSparkleEdges(
      previous.inProgress,
      currentSegments.inProgress,
    );

    const completedEdges = getSparkleEdges(
      previous.completed,
      currentSegments.completed,
    );

    if (availableEdges.right) {
      setFirstBurst((previous) => createNextBurst(previous, "xp"));
    } else if (inProgressEdges.left) {
      setFirstBurst((previous) => createNextBurst(previous, "info"));
    }

    if (inProgressEdges.right) {
      setSecondBurst((previous) => createNextBurst(previous, "info"));
    } else if (completedEdges.left) {
      setSecondBurst((previous) => createNextBurst(previous, "gold"));
    }

    if (completedEdges.right) {
      setThirdBurst((previous) => createNextBurst(previous, "gold"));
    }

    // Save the current snapshot for the next comparison.
    // This must happed AFTER comparing the two snapshots.
    previousSegments.current = currentSegments;
  }, [availableXp, inProgressXp, completedXp]);

  return (
    <div>
      <h2>Quest reward distribution</h2>
      <p>Total: {totalXp} XP</p>
      <DistributionWrapper>
        <DistributionTrack>
          <DistributionSegment $percentage={availablePercentage} $color='xp' />
          <DistributionSegment
            $percentage={inProgressPercentage}
            $color='info'
          />
          <DistributionSegment
            $percentage={completedPercentage}
            $color='gold'
          />
        </DistributionTrack>
        <ParticleEmitter $position={segments.available.end}>
          {firstBurst &&
            particleConfigs.map((particle) => (
              <StarParticle
                key={`${firstBurst.id}-${particle.id}`}
                $size={particle.size}
                $color={firstBurst.color}
                $offsetX={particle.offsetX}
                $offsetY={particle.offsetY}
                $delay={particle.delay}
              />
            ))}
        </ParticleEmitter>
        <ParticleEmitter $position={segments.inProgress.end}>
          {secondBurst &&
            particleConfigs.map((particle) => (
              <StarParticle
                key={`${secondBurst.id}-${particle.id}`}
                $size={particle.size}
                $color={secondBurst.color}
                $offsetX={particle.offsetX}
                $offsetY={particle.offsetY}
                $delay={particle.delay}
              />
            ))}
        </ParticleEmitter>
        <ParticleEmitter $position={segments.completed.end}>
          {thirdBurst &&
            particleConfigs.map((particle) => (
              <StarParticle
                key={`${thirdBurst.id}-${particle.id}`}
                $size={particle.size}
                $color={thirdBurst.color}
                $offsetX={particle.offsetX}
                $offsetY={particle.offsetY}
                $delay={particle.delay}
              />
            ))}
        </ParticleEmitter>
      </DistributionWrapper>

      <p>
        Available: {availableXp} XP ({availablePercentage.toFixed(1)}%)
      </p>
      <p>
        In Progress: {inProgressXp} XP ({inProgressPercentage.toFixed(1)}%)
      </p>
      <p>
        Completed: {completedXp} XP ({completedPercentage.toFixed(1)}%)
      </p>
    </div>
  );
}

const distributionTransition = "4200ms cubic-bezier(0.65, 0, 0.08, 1)";

const DistributionWrapper = styled.div`
  position: relative;
  width: 100%;
`;

const DistributionTrack = styled.div`
  display: flex;
  width: 100%;
  height: 24px;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.md};
  overflow: hidden;
`;

const DistributionSegment = styled.div<{
  $percentage: number;
  $color: SegmentColor;
}>`
  width: ${({ $percentage }) => $percentage}%;
  background-color: ${({ theme, $color }) => theme.colors[$color]};
  flex-shrink: 0;

  transition: width ${distributionTransition};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const ParticleEmitter = styled.div<{
  $position: number;
}>`
  position: absolute;
  top: 50%;
  left: ${({ $position }) => $position}%;

  pointer-events: none;

  /* Zero-sized origin for the particles */
  width: 0;
  height: 0;

  /* Follow the segment boundary using the same animation. */
  transition: left ${distributionTransition};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const particleAnimation = keyframes`
  0% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.3);
  }

  25% {
    opacity: 1;
    transform: translate(
      calc(-50% + var(--offset-x) * 0.35),
      calc(-50% + var(--offset-y) * 0.35)
    ) scale(1);
  }

  100% {
    opacity: 0;
    transform: translate(
      calc(-50% + var(--offset-x)),
      calc(-50% + var(--offset-y))
    ) scale(0);
  }
`;

const StarParticle = styled.span<{
  $size: number;
  $color: SegmentColor;
  $offsetX: number;
  $offsetY: number;
  $delay: number;
}>`
  position: absolute;

  /* Every particle starts at the emitter's origin. */
  left: 0;
  top: 0;

  /* Store each particle's destination in CSS variables. */
  --offset-x: ${({ $offsetX }) => $offsetX}px;
  --offset-y: ${({ $offsetY }) => $offsetY}px;

  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  background: ${({ theme, $color }) => theme.colors[$color]};

  transform: translate(-50%, -50%);

  clip-path: polygon(
    50% 0%,
    62% 38%,
    100% 50%,
    62% 62%,
    50% 100%,
    38% 62%,
    0% 50%,
    38% 38%
  );

  animation: ${particleAnimation} 900ms ease-out ${({ $delay }) => $delay}ms
    both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    opacity: 0;
  }
`;
