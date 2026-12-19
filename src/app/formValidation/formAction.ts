"use server";

export async function addStudent(
    prevState: { message: string },
    formData: FormData
) {
    const name = formData.get("name");

    if (typeof name !== "string" || !name.trim()) {
        return { message: "Name is required" };
    }

    return { message: "Student added successfully" };
}