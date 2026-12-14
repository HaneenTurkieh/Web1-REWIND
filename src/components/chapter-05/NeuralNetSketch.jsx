// A simple drawing of a neural network: 3 inputs, 4 hidden nodes, 1 output.
// It is only a sketch to explain the idea, not a working network.
function NeuralNetSketch() {
  const layers = [3, 4, 1];
  const columnX = [40, 120, 200]; // x position of each layer
  const height = 120;

  // gives the y position of node number "index" inside a layer
  function getY(index, count) {
    return (height / (count + 1)) * (index + 1);
  }

  const lines = [];
  for (let layer = 0; layer < layers.length - 1; layer++) {
    for (let from = 0; from < layers[layer]; from++) {
      for (let to = 0; to < layers[layer + 1]; to++) {
        lines.push({
          id: layer + "-" + from + "-" + to,
          x1: columnX[layer],
          y1: getY(from, layers[layer]),
          x2: columnX[layer + 1],
          y2: getY(to, layers[layer + 1]),
        });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 240 120"
      role="img"
      aria-label="Drawing of a small neural network with three layers"
      className="w-full max-w-xs h-auto"
    >
      {lines.map((line) => (
        <line
          key={line.id}
          x1={line.x1}
          y1={line.y1}
          x2={line.x2}
          y2={line.y2}
          stroke="#0b3fb0"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
      ))}

      {layers.map((count, layerIndex) =>
        Array.from({ length: count }).map((_, nodeIndex) => (
          <circle
            key={layerIndex + "-" + nodeIndex}
            cx={columnX[layerIndex]}
            cy={getY(nodeIndex, count)}
            r="7"
            fill="#ffffff"
            stroke="#0b3fb0"
            strokeWidth="1.5"
          />
        ))
      )}
    </svg>
  );
}

export default NeuralNetSketch;
