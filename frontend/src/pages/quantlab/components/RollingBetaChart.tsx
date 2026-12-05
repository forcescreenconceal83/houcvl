// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { LineChart } from "../../../components/charts/LineChart";
import { formatNumber } from "../../../lib/format";
import { useTx } from "../../../lib/pageText";

export function RollingBetaChart({
  timeline = [], name = "Rolling beta", yName = "Beta (63 trading days)",
}: { timeline?: Array<{ date: string; value: number }>; name?: string; yName?: string }) {
  const tx = useTx();
  return (
    <LineChart
      ariaLabel={tx(name)}
      className="h-72"
      series={[{ name: tx(name), data: timeline.map((item) => [item.date, item.value]) }]}
      yName={tx(yName)}
      yFormat={(v) => formatNumber(v, { digits: 2 })}
    />
  );
}
