import React from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'
import { useState } from 'react'
import { DeleteModelsAPI, GetModelsAPI } from '../services/allAPIs'
import { useEffect } from 'react'
import ModelViewer from '../components/ModelViewer'
import { Button } from 'react-bootstrap'
import { MdDelete } from "react-icons/md";

function ViewModels() {
    const [models, setModels] = useState([])

    const getModels = async () => {
        try {
            const res = await GetModelsAPI()
            console.log(res);
            setModels(res.data)
        }
        catch (err) {
            console.log(err);

        }
    }

    const deleteModel = async (id) => {
        try {
            const res = await DeleteModelsAPI(id)
            console.log(res);
            alert('Model Deleted')
            getModels()
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getModels()

    }, [])
    return (
        <div>
            <Header />
            <div className='row'>
                <div className='col-md-3'>
                    <Sidebar />

                </div>
                <div className='col-md-9'>
                    <div>
                        <h3 className='text-center p-3'>Uploaded Models</h3>

                        {
                            models.length > 0 ?
                                <div className="row">
                                    {
                                        models.map((item) => (
                                            <div key={item._id} className="col-md-6 mb-4">
                                                <div className="card p-3" style={{ minHeight: "450px", width: "100%" }}>
                                                    <div className="d-flex justify-content-between align-items-center">
                                                        <h4 className="mb-0">{item.name}</h4>
                                                        <MdDelete
                                                            fontSize={30}
                                                            style={{ color:"red" }}
                                                            onClick={() => deleteModel(item._id)}
                                                        />
                                                    </div>
                                                    <p>{item.description}</p>
                                                    <ModelViewer fileUrl={item.fileUrl} />
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>

                                :

                                <h4>No Models Uploaded</h4>
                        }
                    </div>


                </div>

            </div>
        </div>
    )
}

export default ViewModels