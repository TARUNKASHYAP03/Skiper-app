"use client";
import WrapButton from "@/components/ui/wrap-button";
import ShareButton from "@/components/ui/share-button";
import React from "react";
import { Globe, Twitter,Linkedin,Link } from "lucide-react";

function page() {
  return (
    <div>
      <h1 className="text-white">Skiper</h1>
      <WrapButton className="mt-10" href="https://google.com">
        <Globe className="animate-spin " />
        Known More
      </WrapButton>
      <ShareButton links={[{ icon: Twitter, label: "Share on Twitter",onClick: () => window.open('https://x.com/TarunKumarpro03') },
      { icon: Globe, label: 'Website', onClick: () => window.open('https://google.com') },
      {icon:Linkedin,label:"Share on linkedin",onClick:()=>window.open('https://www.linkedin.com/in/tarun-kumar-a9b7ab207')}
      ,{icon:Link,label:"Link", onClick:() => window.open('https://t.me//TarunKumarpro03')}
      ]}>
        Share
      </ShareButton>
    </div>
  );
}

export default page;
