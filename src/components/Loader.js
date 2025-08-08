import React from 'react';
import './Loader.css';

const Loader = () => {
  return (
    <div className="loader-wrapper">
      <div className="loadingio-spinner-spinner-977el9wwy2v">
        <div className="ldio-4j5ay0xf86g">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i}></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Loader;
