import styled from "styled-components";
import { useServingSocket } from "../../features/serving/hooks/useServingSocket";
import { useServingStore } from "../../features/serving/store/servingStore";
import { ServingStatusButton } from "../../features/serving/components/ServingStatusButton";

const CLIENT_ID = "manager-1";

export function ManagerPage() {
  const ws = useServingSocket("MANAGER", CLIENT_ID);
  const items = useServingStore((s) => s.items);

  return (
    <Page>
      <Header>
        <Title>운영자 · 주문/서빙 상태</Title>
        <Sub>태블릿 뷰</Sub>
      </Header>

      <Grid>
        {items.map((item) => (
          <Card key={item.id}>
            <Menu>{item.menuName} ({item.quantity})</Menu>
            <Meta>테이블 {item.tableNo}</Meta>
            <ServingStatusButton
              item={item}
              onRequestServe={() => {
                // 운영자가 “조리중 → 서빙요청”을 올리는 커맨드
                ws.send({ type: "MANAGER_REQUEST_SERVE", payload: { id: item.id } });
              }}
            />
          </Card>
        ))}
      </Grid>
    </Page>
  );
}

const Page = styled.div`
  padding: 16px;
  display: grid;
  gap: 14px;
`;

const Header = styled.div`
  display: grid;
  gap: 6px;
`;
const Title = styled.div`
  font-size: 20px;
  font-weight: 900;
`;
const Sub = styled.div`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.muted};
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)); /* 태블릿 느낌 */
  gap: 12px;

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`;

const Card = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: 16px;
  padding: 14px;
  display: grid;
  gap: 10px;
`;

const Menu = styled.div`
  font-weight: 900;
`;
const Meta = styled.div`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.muted};
`;
