import Button from "../../../../UI/Button";

function OrderTotal({
  onClose,
  totalPrice,
  isSholdShowButtons,
}: {
  onClose: () => void;
  totalPrice: number;
  isSholdShowButtons: boolean;
}) {
  const showOrderButton = isSholdShowButtons && (
    <Button variant="primary" size="large">
      Order
    </Button>
  );
  return (
    <div>
      <div className="flex justify-between mt-7">
        <div className="text-bolder text-2xl">Total Amount</div>
        <div className="text-[#ad5502] text-xl font-bold">${totalPrice}</div>
      </div>
      <div className="flex justify-end mt-6 gap-[16px]">
        <Button variant="outline" size="large" onClick={onClose}>
          Close
        </Button>
        {showOrderButton}
      </div>
    </div>
  );
}

export default OrderTotal;
