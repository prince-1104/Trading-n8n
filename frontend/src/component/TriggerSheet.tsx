import type { NodeKind, NodeMetadata } from "./CreateWorkFlow"
import { useState } from "react"
import { Button } from "@/components/ui/button"

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"



const SUPPORTED_TRIGGERS =[{
    id: "timer",
    title: "Timer",
    description: "Run this trigger every x sec/mint",
},{
    id: "price-trigger",
    title: "Price Trigger",
    description: "Runs whenever the price goes above or below a certain number for an asset"
},]


export const TriggerSheet = ({
  onSelect,
}: {
  onSelect: (kind: NodeKind, metadata: NodeMetadata) => void
}) => {
  const [metadata] = useState({})
  const [selectedTrigger, setSelectedTrigger]= useState(SUPPORTED_TRIGGERS[0].id)

  return (
    <Sheet open= {true}>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Select Trigger</SheetTitle>
          <SheetDescription>
            Select the type of Trigger u need
            <Select value={selectedTrigger} onValueChange={(value)=> setSelectedTrigger(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select a trigger" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {SUPPORTED_TRIGGERS.map(({ id, title }) => (
                    <SelectItem
                      key={id}
                      
                      value={id}>{title}</SelectItem>
                  ))}

                {/* {SUPPORTED_TRIGGERS.map(({id, title})=> <>
                <SelectItem onSelect={()=> onselect(
                    id,
                    metadata
                )} value={id}>{title}</SelectItem>
                </>)} */}

                </SelectGroup>
              </SelectContent>
            </Select>
          </SheetDescription>
        </SheetHeader>

        <SheetFooter>
          <Button onClick={()=>{
            onSelect(selectedTrigger,
              metadata
            )
          }} type="submit">create Trigger</Button>
        
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}