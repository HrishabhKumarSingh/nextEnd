"use client";

import { useActionState } from "react";
import { addStudent } from "./formAction";

const initialState = { message: "" };

export default function Student() {
    const [state, formAction] = useActionState(
        addStudent,
        initialState
    );

    return (
        <form action={formAction}>
            <input name="name" placeholder="Student name" />
            <button type="submit">Submit</button>
            <p>{state.message}</p>
        </form>
    );
}