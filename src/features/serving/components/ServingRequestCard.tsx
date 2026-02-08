import styled from "styled-components";
import type { ServingRequest } from "../types/serving.types";

export function ServingRequestCard({
  item,
  disabled,
  onClaim,
}: {
  item: ServingRequest;
  disabled?: boolean;
  onClaim?: () => void;
}) {
  const isRequested = item.status === "SERVE_REQUESTED";
  const isServing = item.status === "SERVING";
  const isDone = item.status === "SERVED";

  return (
    <Card $state={item.status} $disabled={!!disabled}>
      <Top>
        <Title>{item.menuName}</Title>
        <Meta>테이블 {item.tableNo} · {item.quantity}개</Meta>
      </Top>

      <Bottom>
        <State>
          {isRequested && "서빙 요청"}
          {isServing && `서빙 중 (${item.claimedBy ?? "-"})`}
          {isDone && "서빙 완료"}
        </State>

        <Button
          disabled={!isRequested || disabled}
          onClick={onClaim}
          aria-disabled={!isRequested || disabled}
        >
          콜 잡기
        </Button>
      </Bottom>

      {disabled && <LockHint>다른 서버가 처리 중</LockHint>}
    </Card>
  );
}

const Card = styled.div<{ $state: string; $disabled: boolean }>`
  position: relative;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 16px;
  padding: 14px;
  opacity: ${({ $disabled }) => ($disabled ? 0.6 : 1)};
`;

const Top = styled.div`
  display: grid;
  gap: 6px;
`;
const Title = styled.div`
  font-size: 16px;
  font-weight: 800;
`;
const Meta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
`;

const Bottom = styled.div`
  margin-top: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
`;

const State = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
`;

const Button = styled.button`
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 700;
  background: ${({ theme }) => theme.colors.accent};
  color: white;
  cursor: pointer;

  &:disabled {
    background: rgba(255, 255, 255, 0.12);
    cursor: not-allowed;
  }
`;

const LockHint = styled.div`
  position: absolute;
  top: 10px;
  right: 12px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.warn};
`;
