const fs = require('fs');

// Read the model data
const modelData = JSON.parse(fs.readFileSync('/tmp/arm-model-data.json', 'utf8'));

console.log(`Model data has ${modelData.length} top-level items`);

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

// Collect all parts
const allParts = [];

modelData.forEach((dataGroup, groupIndex) => {
  console.log(`\nGroup ${groupIndex} has ${Object.keys(dataGroup).length} parts`);
  
  Object.keys(dataGroup).forEach(partName => {
    const partData = dataGroup[partName];
    
    if (!Array.isArray(partData) || partData.length < 2) {
      console.log(`  Skipping ${partName}: invalid data`);
      return;
    }
    
    try {
      const positions = decodeBase64ToFloat32(partData[0]);
      const indices = decodeBase64ToUint32(partData[1]);
      
      const vertexCount = positions.length / 3;
      const triangleCount = indices.length / 3;
      
      if (vertexCount > 0) {
        console.log(`  ${partName}: ${vertexCount} verts, ${triangleCount} tris`);
        allParts.push({ name: partName, positions, indices });
      }
    } catch (e) {
      console.log(`  Error decoding ${partName}: ${e.message}`);
    }
  });
});

console.log(`\n\nTotal parts extracted: ${allParts.length}`);

// Identify key components for the scene
const keyComponents = {
  base: allParts.filter(p => p.name.includes('base')),
  servos: allParts.filter(p => p.name.includes('servo')),
  links: allParts.filter(p => p.name.includes('link') || p.name.includes('turret') || p.name.includes('wrist')),
  gripper: allParts.filter(p => p.name.includes('gripper') || p.name.includes('rack') || p.name.includes('pinion')),
  camera: allParts.filter(p => p.name.includes('camera')),
  hardware: allParts.filter(p => p.name.includes('ISO') || p.name.includes('nut') || p.name.includes('screw')),
};

console.log('\nKey components:');
Object.keys(keyComponents).forEach(key => {
  console.log(`  ${key}: ${keyComponents[key].length} parts`);
});

// Write a simplified OBJ with just the main structural parts (not fasteners)
const mainParts = allParts.filter(p => !p.name.includes('ISO') && !p.name.includes('nut'));

let objContent = '# Wren 6-DOF Arm - Main Structure\n';
objContent += `# ${mainParts.length} parts\n\n`;

let vertexOffset = 1;

mainParts.forEach(part => {
  objContent += `\no ${part.name.replace(/\s+/g, '_')}\n`;
  
  // Write vertices
  for (let i = 0; i < part.positions.length; i += 3) {
    const x = part.positions[i];
    const y = part.positions[i + 1];
    const z = part.positions[i + 2];
    objContent += `v ${x} ${y} ${z}\n`;
  }
  
  // Write faces
  for (let i = 0; i < part.indices.length; i += 3) {
    const i1 = part.indices[i] + vertexOffset;
    const i2 = part.indices[i + 1] + vertexOffset;
    const i3 = part.indices[i + 2] + vertexOffset;
    objContent += `f ${i1} ${i2} ${i3}\n`;
  }
  
  vertexOffset += part.positions.length / 3;
});

fs.writeFileSync('/tmp/wren-arm-main.obj', objContent);
console.log('\nWritten main structure to /tmp/wren-arm-main.obj');

// Export metadata
const metadata = {
  totalParts: allParts.length,
  mainParts: mainParts.length,
  components: Object.keys(keyComponents).reduce((acc, key) => {
    acc[key] = keyComponents[key].map(p => p.name);
    return acc;
  }, {})
};

fs.writeFileSync('/tmp/wren-arm-metadata.json', JSON.stringify(metadata, null, 2));
console.log('Metadata written');
