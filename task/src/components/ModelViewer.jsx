import React from 'react'
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center, Bounds } from "@react-three/drei";
import { serverURL } from '../services/serverURL';

function Model({ url }) {
    const { scene } = useGLTF(url);

    return <primitive object={scene} />;
}

function ModelViewer({ fileUrl }) {
  return (
    
    <Canvas
            style={{
                width: "100%",
                height: "300px"
            }}
            camera={{
                position: [0, 0, 5],
                fov: 45
            }}
        >

            <ambientLight intensity={1} />

            <directionalLight 
                position={[5,5,5]}
                intensity={2}
            />

            <Bounds fit clip observe margin={1.2}>

                <Model
                    url={`${serverURL}/uploads/${fileUrl}`}
                />

            </Bounds>


            <OrbitControls />

        </Canvas>
  )
}

export default ModelViewer