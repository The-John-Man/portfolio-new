const fs = require('fs');
const path = require('path');

// Read the extracted model data
const modelData = JSON.parse(fs.readFileSync('/tmp/arm-model-data.json', 'utf8'));

console.log(`Found ${modelData.length} parts in the assembly`);

// Helper to decode base64 to typed array
function decodeBase64ToFloat32(base64) {
  const binary = Buffer.from(base64, 'base64');
  const floats = new Float32Array(binary.buffer, binary.byteOffset, binary.length / 4);
  return Array.from(floats);
}

function decodeBase64ToUint32(base64) {
  const binary = Buffer.from(base64, 'base64');
  const uints = new Uint32Array(binary.buffer, binary.byteOffset, binary.length / 4);
  return Array.from(uints);
}

// Convert to OBJ format for each part
const objParts = [];
let totalVertices = 0;

modelData.forEach((part, partIndex) => {
  const name = part.name || `part_${partIndex}`;
  
  // Decode geometry
  const positions = part.base ? decodeBase64ToFloat32(part.base[0]) : [];
  const indices = part.base && part.base.length > 1 ? decodeBase64ToUint32(part.base[1]) : [];
  
  if (positions.length === 0) {
    console.log(`Skipping empty part: ${name}`);
    return;
  }
  
  const vertexCount = positions.length / 3;
  console.log(`Part ${partIndex} (${name}): ${vertexCount} vertices, ${indices.length / 3} triangles`);
  
  objParts.push({ name, positions, indices, partIndex });
  totalVertices += vertexCount;
});

console.log(`Total vertices across all parts: ${totalVertices}`);

// Write combined OBJ
let objContent = '# Wren 6-DOF Arm - Extracted from HTML\n';
objContent += `# ${objParts.length} parts, ${totalVertices} vertices\n\n`;

let vertexOffset = 1; // OBJ indices start at 1

objParts.forEach(part => {
  objContent += `\no ${part.name}\n`;
  
  // Write vertices
  for (let i = 0; i < part.positions.length; i += 3) {
    const x = part.positions[i];
    const y = part.positions[i + 1];
    const z = part.positions[i + 2];
    objContent += `v ${x} ${y} ${z}\n`;
  }
  
  // Write faces
  if (part.indices && part.indices.length > 0) {
    for (let i = 0; i < part.indices.length; i += 3) {
      const i1 = part.indices[i] + vertexOffset;
      const i2 = part.indices[i + 1] + vertexOffset;
      const i3 = part.indices[i + 2] + vertexOffset;
      objContent += `f ${i1} ${i2} ${i3}\n`;
    }
  }
  
  vertexOffset += part.positions.length / 3;
});

// Write OBJ file
fs.writeFileSync('/tmp/wren-arm.obj', objContent);
console.log('Written to /tmp/wren-arm.obj');

// Also export part metadata for scene building
const metadata = {
  parts: objParts.map(p => ({
    name: p.name,
    vertexCount: p.positions.length / 3,
    triangleCount: p.indices.length / 3
  })),
  joints: ['J1', 'J2', 'J3', 'J4', 'J5', 'J6'],
  totalVertices,
  totalParts: objParts.length
};

fs.writeFileSync('/tmp/wren-arm-metadata.json', JSON.stringify(metadata, null, 2));
console.log('Metadata written to /tmp/wren-arm-metadata.json');
