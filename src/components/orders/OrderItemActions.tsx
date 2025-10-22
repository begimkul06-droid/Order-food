import Button from "./UI/Button";
import Minus from "./UI/Minus";
import Plus from "./UI/Plus";

interface OrderItemActionsProps {
  onIncrease: () => void;
  onDecrease: () => void;
}

function OrderItemActions({ onIncrease, onDecrease }: OrderItemActionsProps) {
  return (
    <div className="flex items-center gap-[14px]">
      <Button variant="outline" size="small" onClick={onIncrease}>
        <Plus />
      </Button>
      <Button variant="outline" size="small" onClick={onDecrease}>
        <Minus />
      </Button>
    </div>
  );
}

export default OrderItemActions;
