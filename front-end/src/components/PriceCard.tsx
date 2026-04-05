import { useStocks } from "../hooks/useStocks";

type Props = {
  title: string;
  value: string;
  change?: string;
  positive?: boolean;
};

const PriceCard = ({ title, value, change, positive }: Props) => {
  return (
    <div className="bg-slate-800 p-5 rounded-2xl border border-slate-700 w-full max-w-[250px]">
      <div className="text-sm text-slate-400 mb-1">{title}</div>
      <div className="flex items-end gap-3">
        <div className="text-3xl font-semibold text-white tracking-tight">
          {value}
        </div>

        {change && (
          <div
            className={`text-base font-medium flex items-center gap-1 pb-1
              ${positive ? "text-green-400" : "text-red-400"}`}
          >
            {positive ? "↑" : "↓"} {change}
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceCard;