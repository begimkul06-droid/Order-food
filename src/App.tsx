import { lazy, Suspense, useCallback, useState } from "react";
import Header from "./components/Header";
import Menu from "./components/menu/Menu";
import Summary from "./components/Summary";
import Modal from "./components/orders/UI/Modal";

const Orders = lazy(() => import("./components/orders/Orders"));

export interface MenuTypes {
  id: string;
  title: string;
  description: string;
  price: number;
  amount?: string;
}

// список блюд лучше хранить вне компонента
const MEALS: MenuTypes[] = [
  {
    id: "f101",
    title: "Sushi",
    description: "Finest fish and veggies",
    price: 22.99,
  },
  {
    id: "f19",
    title: "Schnitzel",
    description: "A german specialty!",
    price: 16.0,
  },
  {
    id: "f5",
    title: "Lagman",
    description: "Traditional noodle dish",
    price: 12.99,
  },
  {
    id: "f3",
    title: "Green Bowl",
    description: "Healthy...and green...",
    price: 19.99,
  },
];

function App() {
  const [orders, setOrders] = useState<MenuTypes[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const toggleModal = useCallback(() => setIsModalOpen((prev) => !prev), []);

  const addOrderHandler = (meal: MenuTypes) => {
    setOrders((prevOrders) => {
      const existing = prevOrders.find((item) => item.id === meal.id);

      if (!existing) {
        return [...prevOrders, { ...meal, amount: meal.amount || "1" }];
      }

      return prevOrders.map((item) =>
        item.id === meal.id
          ? {
              ...item,
              amount: String(Number(item.amount) + Number(meal.amount)),
            }
          : item
      );
    });
  };

  const decreaseOrderHandler = (id: string) => {
    setOrders((prevOrders) =>
      prevOrders
        .map((item) =>
          item.id === id && item.amount
            ? { ...item, amount: String(Number(item.amount) - 1) }
            : item
        )
        .filter((item) => Number(item.amount) > 0)
    );
  };

  const increaseOrderHandler = (id: string) => {
    setOrders((prevOrders) =>
      prevOrders.map((item) =>
        item.id === id && item.amount
          ? { ...item, amount: String(Number(item.amount) + 1) }
          : item
      )
    );
  };

  return (
    <div>
      <Header countOfFood={orders} showOrder={toggleModal} />
      <Summary />
      <Menu menu={MEALS} onAdd={addOrderHandler} />

      <Modal isOpen={isModalOpen} onClose={toggleModal}>
        <Suspense fallback={<p>semochka chagyp tur</p>}>
          <Orders
            orders={orders}
            onClose={toggleModal}
            onDecrease={decreaseOrderHandler}
            onIncrease={increaseOrderHandler}
          />
        </Suspense>
      </Modal>
    </div>
  );
}

export default App;
