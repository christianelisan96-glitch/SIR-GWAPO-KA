import React from "react"
import {Button, Table} from "react-bootstrap"
import {MdEdit, MdDeleteForever, MdDelete, MdBusAlert} from "react-icons/md"

const AlertTable = ({data, handleDelete, handleUpdate}) => {
  return (
    <div>
      <Table responsive="sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Date Time</th>
            <th>Desecription</th>
            <th>Resolved</th>
            <th>Health Record</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {data.map((alert, key) => {
            return(
              <tr key={key}>
                <td>{key + 1}</td>
                <td>{alert.date_time}</td>
                <td>{alert.description}</td>
                <td>{alert.resolved}</td>
                <td>{alert.HealthRecordId}</td>
                <td></td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    title="Edit"
                    onClick={() => handleUpdate(alert)}
                    >
                      <MdEdit/>
                  </Button>{" "}
                  <Button 
                    variant="danger"
                    title="Delete"
                    size="sm"
                    onClick={() => handleDelete(alert.id)}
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

export default AlertTable