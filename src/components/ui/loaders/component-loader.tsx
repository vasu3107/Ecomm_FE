import React from 'react';
import { BeatLoader } from 'react-spinners';

const ComponentLoader = (props: any) => (
    <div className="loader-overlay">
        <BeatLoader color="#277aae" />
    </div>
);

export default ComponentLoader;