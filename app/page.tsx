import Image from "next/image";
import {Input} from "@/components/ui/input"

export default function Home() {

  return (
    <>
      <div className="h-50 w-100">
          <Input label={'Custom'} inputSize='sm' placeholder='Custom'/>
    </div>
    </>
  );
}
