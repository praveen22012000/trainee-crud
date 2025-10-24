import React, { useEffect, useState } from "react";
import Label from "../../atoms/Label/Label";
import Input from "../../atoms/input/Input";
import Button from "../../atoms/button/button";
import "./PopupForm.css";


type PopupFormProps = {
  onClose: () => void;
  trainee?:Trainee | null;
};

interface Trainee {
  id?:number;
  name:string;
  email:string;
  department:string;
  stipend:number;
}

const PopupForm: React.FC<PopupFormProps> = ({ onClose,trainee }) => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [stipend, setStipend] = useState<string>("");

  useEffect(()=>{

        //  console.log('[PopupForm] trainee prop changed:', trainee);
        if(trainee)
        {
            setName(trainee.name);
            setEmail(trainee.email);
            setDepartment(trainee.department);
            setStipend(trainee.stipend.toString());
        }
        else
        {
          setName("");
          setEmail("");
          setDepartment("");
          setStipend("");
        }
  },[trainee])

  //Marks the function as asynchronous, meaning it can use await inside.
  //Async functions let you wait for long tasks (like server requests) without freezing the app
  const fetchData = async () => {
    
    //Collects all the form input values into a single object.
    const payload = {
      name,
      email,
      department,
      stipend:Number(stipend),
    };

    //response is a Response object returned by fetch.It holds the server’s reply: status, headers, and body.The body contains the JSON data you sent back or the saved object
    const response = await fetch(
      trainee
      ? `http://localhost:8080/First_Project/Trainee?id=${trainee.id}`:
      "http://localhost:8080/First_Project/Trainee",
      {
        method: trainee? "PUT":"POST",
        headers: {
          "Content-Type": "application/json", //  Exact spelling and case
        },
        //JSON.stringify(payload) converts a JavaScript object into a JSON string so it can travel over the network.
        body: JSON.stringify(payload),
      }
    );

    //response.json() is a function that reads the response body and converts it from JSON text into a JavaScript object
    const data = await response.json();
    console.log(data);
  };

  const  onSubmit = async() => 
  {
   await fetchData();
    onClose();
  };

  

  return (
    <div className="form_style">
      <div>
        <Label htmlfor="name">Name</Label>
        <Input
          type="text"
          id="name"
          name="name"
          className="input_box_css"
          value={name}
          onChange={(e) => setName(e.target.value)}
        ></Input>
      </div>

      <div>
        <Label htmlfor="email">Email</Label>
        <Input
          type="email"
          id="email"
          name="email"
          className="input_box_css"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        ></Input>
      </div>

      <div>
        <Label htmlfor="department">Department</Label>
        <Input
          type="text"
          id="department"
          name="department"
          className="input_box_css"
          onChange={(e) => setDepartment(e.target.value)}
          value={department}
        ></Input>
      </div>

      <div>
        <Label htmlfor="stipend">Stipend</Label>
        <Input
          type="number"
          id="stipend"
          name="stipend"
          className="input_box_css"
          value={stipend}
          onChange={(e) => setStipend(e.target.value)}
        ></Input>
      </div>

      <div>
        <Button onClick={onSubmit}>Submit</Button>
      </div>
    </div>
  );
};

export default PopupForm;
