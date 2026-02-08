import styled from "styled-components";
import { FilterBar } from "../../features/serving/components/FilterBar";
import { ServingRequestCard } from "../../features/serving/components/ServingRequestCard";
import { SwipeToComplete } from "../../features/serving/components/SwipeToComplete";
import { useServingStore } from "../../features/serving/store/servingStore";
import { useServingSocket } from "../../features/serving/hooks/useServingSocket";

const CLIENT_ID = "staff-1"; // 데모: 실제론 로그인/디바이스 기반으로 생성

export function ServerPage() {
  const ws = useServingSocket("SERVER", CLIENT_ID);

  const items = useServingStore((s) => s.items);
  const filter = useServingStore((s) => s.filter);
  const claimOptimistic = useServingStore((s) => s.claimOptimistic);
  const completeOptimistic = useServingStore((s) => s.completeOptimistic);

  // 필터링
  const filtered = items.filter((x) => {
    const menuOk =
      filter.menuQuery.trim() === "" ||
      x.menuName.toLowerCase().includes(filter.menuQuery.toLowerCase());
    const tableOk = filter.tableNo == null || x.tableNo === filter.tableNo;
    // 서버 화면에는 "서빙 요청/서빙중/완료" 다 보여줘도 되는데,
    // 보통은 요청/내가 처리중 중심으로 보여줌
    return menuOk && tableOk && x.status !== "COOKING";
  });

  return (
    <Page>
      <Header>
        <Title>서빙 콜</Title>
        <Sub>접속: {CLIENT_ID}</Sub>
      </Header>

      <FilterBar />

      <List>
        {filtered.map((item) => {
            const someoneElseServing =
            item.status === "SERVING" && Boolean(item.claimedBy) && item.claimedBy !== CLIENT_ID;

            const iAmServing =
            item.status === "SERVING" && item.claimedBy === CLIENT_ID;


            return (
                <div key={item.id}>
                <ServingRequestCard
                    item={item}
                    disabled={someoneElseServing}
                    onClaim={() => {
                    // 1) 낙관적 업데이트
                    claimOptimistic(item.id, CLIENT_ID);
                    // 2) 서버에 claim 요청
                    ws.send({ type: "SERVER_CLAIM_SERVE", payload: { id: item.id, clientId: CLIENT_ID } });
                    }}
                />

                {iAmServing && (
                    <SwipeToComplete
                    onComplete={() => {
                        completeOptimistic(item.id);
                        ws.send({ type: "SERVER_COMPLETE_SERVE", payload: { id: item.id, clientId: CLIENT_ID } });
                    }}
                    />
                )}
                </div>
            );
            })}
        </List>   
    </Page>
    );
}

const Page = styled.div`
  max-width: 520px; /* 모바일 느낌 */
  margin: 0 auto;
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

const List = styled.div`
  display: grid;
  gap: 12px;
`;
