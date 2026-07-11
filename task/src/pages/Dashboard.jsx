import React from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { useState } from 'react'
import { UploadModelsAPI } from '../services/allAPIs'

function Dashboard() {
    const [modelData, setModelData] = useState({
        name: "",
        description: "",
        file: null
    })

    const handleupload = async () => {
        if (!modelData.name || !modelData.description || !modelData.file) {
            alert('Please fill all the required fields')

        }
        else {
            const formData = new FormData();
            formData.append("name", modelData.name);
            formData.append("description", modelData.description);
            formData.append("file", modelData.file);

            try {
                const res = await UploadModelsAPI(formData)
                console.log(res);
                alert('model uploaded successfully')
            }
            catch (err) {
                console.log(err);

            }

        }

    }
    return (
        <div>
            <Header />
            <div className='row'>
                <div className='col-md-3'>
                    <Sidebar />
                </div>
                <div className="col-md-9 p-4">

                    <div className="card shadow border-0 m-4">
                        <div className="card-body">
                            <h3 className="text-center mb-4">
                                Upload 3D Models
                            </h3>
                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Model Name
                                </label>

                                <input
                                    type="text"
                                    onChange={e => setModelData({ ...modelData, name: e.target.value })}
                                    className="form-control"
                                    placeholder="Enter model name"
                                />

                            </div>

                            <div className="mb-3">
                                <label className="form-label fw-semibold">
                                    Description
                                </label>

                                <input
                                    type="text"
                                    onChange={e => setModelData({ ...modelData, description: e.target.value })}
                                    className="form-control"
                                    placeholder=""
                                />
                            </div>
                            <div className="mb-3">

                                <label className="form-label fw-semibold">
                                    Upload Model
                                </label>

                                <input
                                    type="file"
                                    onChange={e => setModelData({ ...modelData, file: e.target.files[0] })}
                                    className="form-control"
                                    accept=".glb"
                                />
                            </div>

                            <button className="btn btn-primary w-100" onClick={handleupload}>
                                Upload
                            </button>
                        </div>

                    </div>

                </div>

            </div>
        </div>

    )
}

export default Dashboard