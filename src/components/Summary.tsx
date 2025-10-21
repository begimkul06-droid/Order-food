import { memo } from 'react';
import mainBg from '../assets/images/main_bg.jpg';

function Summary() {
    return (
        <div
            className="min-h-[400px] bg-center bg-no-repeat bg-cover relative flex items-center justify-center pt-36"
            style={{ backgroundImage: `url(${mainBg})` }}
        >
            <div className="bg-[#383838] text-white max-w-[854px] m-auto px-[54px] py-[36px] rounded-3xl text-center ">
                <h3 className="text-4xl font-bold ">
                    Delicious Food, Delivered To You
                </h3>
                <p className="text-[20px] font-weight-[500] mt-[28px]">
                    Choose your favorite meal from our broad selection of
                    available meals and enjoy a delicious lunch or dinner at
                    home.
                </p>
                <p className="text-[20px] font-weight-[500] mt-[20px]">
                    All our meals are cooked with high-quality ingredients,
                    just-in-time and of course by experienced chefs!
                </p>
            </div>
        </div>
    );
}

export default memo(Summary);
