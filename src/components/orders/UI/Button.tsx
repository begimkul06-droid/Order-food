// tailwind css ---> Стилизация учун
// twMerge ---> Бул библиотека (if-else жардам берет)
// variant: primary,outline
// size: small, large
// buttonText + hover: #8a2b06
// buttonActive: #993108
// disabled: #cac6c4
//

import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

interface ButtonProps {
    children: ReactNode;
    variant: 'primary' | 'outline';
    size: 'small' | 'large';
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
}
type ButtonCommonProps = ButtonProps &
    React.ButtonHTMLAttributes<HTMLButtonElement>;

const variantClasses = {
    primary: {
        default:
            'bg-[#8a2b06] text-white cursor-pointer flex flex-row items-center min-h-[38px]',
        hover: 'hover:bg-[#7e2a0a]',
        active: 'active:bg-[#993108] active:scale-[1.01]',
    },
    outline: {
        default:
            'bg-trasparent text-[#8a2b06] border border-[#8a2b06] cursor-pointer flex flex-row items-center min-h-[38px]',
        hover: 'hover:bg-[#8a2b06] hover:text-white',
        active: 'active:bg-[#993108] active:scale-[1.01]',
    },
};

const buttonSizeClasses = {
    small: 'rounded-md px-[14px] py-[8px]',
    large: 'rounded-3xl px-[32px] py-[10px]',
};

function Button(props: ButtonCommonProps) {
    const { children, rightIcon, leftIcon, variant, size, ...rest } = props;

    const hasIconSpaces = rightIcon || leftIcon ? 'gap-[10px]' : 'gap-[0px]';

    const buttonClasses = variantClasses[variant];
    return (
        <button
            className={twMerge(
                buttonClasses.default,
                buttonClasses.hover,
                buttonClasses.active,
                buttonSizeClasses[size],
                hasIconSpaces
            )}
            {...rest}
        >
            {leftIcon}
            {children}
            {rightIcon}
        </button>
    );
}
export default Button;
