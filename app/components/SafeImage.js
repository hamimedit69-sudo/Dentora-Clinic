"use client";

import Image from "next/image";
import { useState } from "react";

export default function SafeImage({ alt = "", ...props }) {
    const [failed, setFailed] = useState(false);
    if (failed) return null;
    return <Image alt={alt} onError={() => setFailed(true)} {...props} />;
}