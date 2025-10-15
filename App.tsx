import React from 'react';

const App: React.FC = () => {
  // Styles for the main container to fill the entire viewport.
  const fullScreenContainerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    overflow: 'hidden', // Hide any potential scrollbars from the container itself
  };

  // Styles for the iframe to fill its container completely.
  const iframeStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    border: 'none',
    padding: 0,
    margin: 0,
  };

  return (
    <div style={fullScreenContainerStyle}>
      <iframe
        loading="lazy"
        style={iframeStyle}
        // The Canva embed URL with controls hidden.
        src="https://www.canva.com/design/DAGx-jvdQBk/TYcicj7JNMTeHTfnMj_AeA/view?embed&hidecontrols=true"
        allowFullScreen={true}
        allow="fullscreen"
        // Title for accessibility.
        title="Embedded Canva Design"
      ></iframe>
    </div>
  );
};

export default App;
