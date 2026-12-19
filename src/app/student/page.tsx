import { addStudent } from "./action";

export default function Student() {
    return(
        <form action={addStudent}>
            <input type="text" name="name" placeholder="Enter Name"/><br/>
            <input type="text" name="email" placeholder="Enter email"/><br/>
            <input type="text" name="course" placeholder="Enter course"/><br/>
            <button type="submit">Add Student</button>
        </form>
    )
}