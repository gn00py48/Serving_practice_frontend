import styled from "styled-components";
import { useServingStore } from "../store/servingStore";

export function FilterBar() {
  const filter = useServingStore((s) => s.filter);
  const setFilter = useServingStore((s) => s.setFilter);

  return (
    <Wrap>
      <Input
        placeholder="메뉴 이름 검색"
        value={filter.menuQuery}
        onChange={(e) => setFilter({ menuQuery: e.target.value })}
      />
      <Input
        placeholder="테이블 번호"
        inputMode="numeric"
        value={filter.tableNo ?? ""}
        onChange={(e) => {
          const v = e.target.value.trim();
          setFilter({ tableNo: v === "" ? undefined : Number(v) });
        }}
      />
    </Wrap>
  );
}

const Wrap = styled.div`
  display: grid;
  grid-template-columns: 1fr 140px;
  gap: 10px;
`;

const Input = styled.input`
  border: 1px solid ${({ theme }) => theme.colors.line};
  background: ${({ theme }) => theme.colors.card};
  color: #fff;
  padding: 12px 12px;
  border-radius: 12px;
  outline: none;
`;
