"use client";

import { useSearchParams } from "next/navigation";
import VideoCall from "../(main)/video-call/video-call-ui";

export default function VideoCallPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("sessionId");
  const token = searchParams.get("token");

  return <VideoCall sessionId={sessionId} token={token} />;
}
