import React, { useEffect, useState } from "react";
import MainLayout from "../templates/MainLayout/MainLayout";
import Button from "../atoms/button/button";
import "./homepage.css";
import PopupForm from "../organisms/PopupForm/PopupForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-regular-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

//In TypeScript, an interface is like a blueprint or shape that describes what properties an object must have and what their types are.
//This defines a TypeScript interface — a blueprint for trainee objects.
interface HomePageProps {
  id: number;
  name: string;
  email: string;
  department: string;
  stipend: number;
}

const Homepage = () => {

  const [display, setDisplay] = useState<boolean>(false);

  //data is going to be an array ([]) of objects that follow the HomePageProps structure.”
  const [data, setData] = useState<HomePageProps[]>([]);

  //This is TypeScript syntax that tells what kind of data this state can hold.
  const [selectedTrainee, setSelectedTrainee] = useState<HomePageProps | null>(null);

  const handlePopupOpen = () => 
  {
    //It clears any previously selected trainee data before opening the popup,so that the popup form opens in “Add New” mode with empty fields,instead of showing old trainee information from a previous edit.
    setSelectedTrainee(null);
    setDisplay(true);
  };

  const handlePopupClose = () => {
    setDisplay(false);
  };

  const getFetchData = async () => {
    const response = await fetch(
      "http://localhost:8080/First_Project/Trainee",
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      }
    );

    //this line converts the response into json object
    const responseData = await response.json();
    setData(responseData);
  };

  console.log(data);

  const handleEdit = (trainee: HomePageProps) => {
    setSelectedTrainee(trainee);
    setDisplay(true);
  };

  useEffect(() => {
    getFetchData();
  }, []);

  
  const deleteTrainee = async(id: number)=>{
      console.log(id);

      if(id)
      {
          try{
            //The response variable stores that reply from the server.response.status,response.ok
            const response= await fetch(
                  `http://localhost:8080/First_Project/Trainee?id=${id}`,
                  {
                    method:"DELETE",
                    headers:{"Content-Type":"application/json"},//“Hey server! I’m sending you data in JSON format. Please read it as JSON.”
                  }
                  
            );

              const data=await response.json();
              console.log("Deleted",data);
          }

          catch(error)
          {
            console.log(error);
          }
      }

  }


const handleDelete=async (id:number)=>
{
      await deleteTrainee(id);
      getFetchData();
}

  return (
    <MainLayout>
      <div className="main_container">
        <div className="main_top_container">
          <Button className="button_style" onClick={handlePopupOpen}>
            Add+
          </Button>
        </div>

        <div className="main_bottom_container">
          {display && (
            <PopupForm onClose={handlePopupClose} trainee={selectedTrainee} />
          )}

          <table className="table_style">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Stipend</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.department}</td>
                  <td>{item.stipend}</td>
                  <td>
                    {}
                    <div>
                      <FontAwesomeIcon
                        icon={faEdit}
                        onClick={() => handleEdit(item)}
                      ></FontAwesomeIcon>

                        <FontAwesomeIcon icon={faTrash}
                      onClick={()=>handleDelete(item.id)}
                      ></FontAwesomeIcon>
                    </div>
               
                    
                 
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MainLayout>
  );
};

export default Homepage;
