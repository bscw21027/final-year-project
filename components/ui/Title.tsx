import React from 'react';

type HeaderProps = {
    title: string;
};

const Title: React.FC<HeaderProps> = ({title}) => {
    return (
        <div><span className="font-semibold text-2xl">{title}</span></div>
    );
};

export default Title;