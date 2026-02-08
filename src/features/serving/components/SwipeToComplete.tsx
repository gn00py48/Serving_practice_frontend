import { useSwipeable } from "react-swipeable";
import styled from "styled-components";

export function SwipeToComplete({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const handlers = useSwipeable({
    onSwipedRight: () => onComplete(),
    delta: 60,
    trackMouse: true, // 데스크탑 테스트도 가능
  });

  return (
    <Wrap {...handlers}>
      <Hint>👉 오른쪽으로 스와이프해서 서빙 완료</Hint>
    </Wrap>
  );
}

const Wrap = styled.div`
  margin-top: 10px;
  border-radius: 14px;
  padding: 12px;
  background: rgba(124, 92, 255, 0.18);
  border: 1px dashed rgba(124, 92, 255, 0.5);
`;

const Hint = styled.div`
  font-size: 13px;
  color: rgba(255,255,255,0.9);
  font-weight: 700;
`;
