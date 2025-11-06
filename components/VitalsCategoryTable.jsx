import React from "react"
import {Button, Table} from "react-bootstrap"
import {MdEdit, MdDeleteForever, MdDelete, MdBusAlert} from "react-icons/md"

const VitalsCategoryTable = ({data, handleDelete, handleUpdate}) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Description</th>
            <th>Unit</th>
            <th>Health Record</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((vitalscategory, key) => {
            return(
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{vitalscategory.description}</td>
                <td>{vitalscategory.unit}</td>
                <td>{vitalscategory.HealthRecordId}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(vitalscategory)}
                    >
                      <MdEdit/>
                  </Button>{" "}
                  <Button 
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(vitalscategory.id)}
                  >  
                    <MdDelete/>
                  </Button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
    </div>
  )
}

export default VitalsCategoryTable