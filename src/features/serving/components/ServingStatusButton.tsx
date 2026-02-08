import styled from "styled-components";
import type { ServingRequest } from "../types/serving.types";

export function ServingStatusButton({
  item,
  onRequestServe,
}: {
  item: ServingRequest;
  onRequestServe: () => void;
}) {
  const label =
    item.status === "COOKING" ? "조리중" :
    item.status === "SERVE_REQUESTED" ? "서빙 요청" :
    item.status === "SERVING" ? "서빙 중" :
    "서빙 완료";

  const canRequest = item.status === "COOKING";

  return (
    <Btn disabled={!canRequest} onClick={onRequestServe}>
      {label}
    </Btn>
  );
}

const Btn = styled.button`
  border: 0;
  border-radius: 12px;
  padding: 10px 12px;
  font-weight: 800;
  background: rgba(255,255,255,0.12);
  color: #fff;
  cursor: pointer;

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }
`;
