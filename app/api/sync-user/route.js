import { checkUser } from "@/lib/checkUser";

export async function POST(req) {
  try {
    const user = await checkUser();

    if (!user) {
      return new Response(JSON.stringify({ message: "User not found or not logged in" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ message: "User synced successfully" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to sync user:", error);
    return new Response(JSON.stringify({ message: "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
