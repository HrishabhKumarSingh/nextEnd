"use server";
export async function addStudent(formData:FormData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const course = formData.get("course");
    if(
        typeof name != "string" || !name.trim() ||
        typeof email != "string" || !email.trim() ||
        typeof course != "string" || !course.trim()
    ) {
        return {error: "All field are required"};
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { error: "Invalid email address" };
    }
    return { success: "Student registered successfully" };
}