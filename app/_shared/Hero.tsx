"use client"
import React, { useState } from 'react'
import { Monitor, MonitorSmartphone, Tablet, Smartphone, ChevronRight } from "lucide-react"
import { toast } from "sonner"

import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupTextarea,
} from "@/components/ui/input-group"


import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Send } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AnimatedGradientText } from '@/components/ui/animated-gradient-text'
import { suggestions } from '@/data/constant'
import { DeviceType } from '@/type/type'
import { useUser } from '@clerk/shared/react/index'
import { useAuth } from '@clerk/react'
import { useRouter } from 'next/dist/client/components/navigation'
import axios from 'axios' 
import { randomUUID } from 'crypto'
import { Spinner } from '@/components/ui/spinner'


const Hero = () => {

    const [userInput, setUserInput] = useState<string>();
    const [selectedDevice, setSelectedDevice] = useState<DeviceType>('desktop');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    // console.log(selectedDevice);

    const router = useRouter();

    const {user} = useUser();
        // or
    // const {isSignedIn} = useAuth();

    const onCreateProject = async () =>{
        if(!user){
            router.push('/sign-in');
            return;
        }
        //Create New Project

        if(!userInput){
            toast.error('Please enter your design idea');
            return;
        }
        setIsLoading(true);
        const projectId = crypto.randomUUID()
        const resutlt = await axios.post('/api/project',{
            userInput: userInput,
            device: selectedDevice,
            projectId: projectId,
        })

        console.log(resutlt.data);
        setIsLoading(false);

        // navigate to project Route
        router.push('/project/'+projectId);

    }


    return (
        <div className='p-10 md:px-24 lg:px-48 xl:px-60 mt-8'>
            <div className='flex items-center justify-center w-full mb-5'>
                <div className="group relative max-w-sm flex items-center justify-center rounded-full px-4 py-1.5 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f]">
                    <span
                        className={cn(
                            "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-[#ffaa40]/50 via-[#9c40ff]/50 to-[#ffaa40]/50 bg-[length:300%_100%] p-[1px]"
                        )}
                        style={{
                            WebkitMask:
                                "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            WebkitMaskComposite: "destination-out",
                            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            maskComposite: "subtract",
                            WebkitClipPath: "padding-box",
                        }}
                    />
                    🎉 <hr className="mx-2 h-4 w-px shrink-0 bg-neutral-500" />
                    <AnimatedGradientText className="text-sm font-medium">
                        Introducing Magic UI
                    </AnimatedGradientText>
                    <ChevronRight className="ml-1 size-4 stroke-neutral-500 transition-transform duration-300 ease-in-out group-hover:translate-x-0.5" />
                </div>
            </div>

            <h2 className='text-5xl font-bold text-center'>Design High Quality <span className='text-orange-600'>Website and Mobile App</span>Designs</h2>
            <p className='text-lg text-center text-gray-600 mt-3'>Imagine your idea and turn into reality</p>

            <div className="flex  mt-5 w-full gap-6 items-center justify-center">
                <InputGroup className="max-w-lg bg-white z-10 rounded-2xl">
                    <InputGroupTextarea
                        data-slot="input-group-control"
                        className="flex field-sizing-content min-h-24 w-full resize-none rounded-md bg-transparent px-3 py-2.5 text-base transition-[color,box-shadow] outline-none md:text-sm"
                        placeholder="Enter what design your want to create"
                        value={userInput}
                        onChange={(e)=>setUserInput(e.target?.value)}
                    />
                    <InputGroupAddon align="block-end">
                        <Select defaultValue='desktop' onValueChange={(value)=>setSelectedDevice(value as DeviceType)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>

                                    <SelectGroup>
                                        <SelectItem value="desktop">
                                            <div className="flex items-center gap-2">
                                                <Monitor className="w-4 h-4" />
                                                Desktop
                                            </div>
                                        </SelectItem>

                                        <SelectItem value="desktop-hd">
                                            <div className="flex items-center gap-2">
                                                <MonitorSmartphone className="w-4 h-4" />
                                                Desktop HD
                                            </div>
                                        </SelectItem>

                                        <SelectItem value="tablet">
                                            <div className="flex items-center gap-2">
                                                <Tablet className="w-4 h-4" />
                                                Tablet
                                            </div>
                                        </SelectItem>

                                        <SelectItem value="mobile">
                                            <div className="flex items-center gap-2">
                                                <Smartphone className="w-4 h-4" />
                                                Mobile
                                            </div>
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        <InputGroupButton className="ml-auto" 
                        disabled={isLoading} size="sm" variant="default" onClick={()=>onCreateProject()}>
                           {isLoading ? <Spinner /> : <Send />}
                        </InputGroupButton>
                    </InputGroupAddon>
                </InputGroup>
            </div>

            <div className='flex gap-3 mt-4'>
                {suggestions.map((suggestion, index)=>{
                   return (
                    <div key={index} className='p-2 border rounded-2xl flex flex-col items-center bg-white z-10 cursor-pointer'
                    onClick={()=>setUserInput(suggestion?.description)}
                    >

                        <h2 className='text-lg'>{suggestion?.icon}</h2>
                        <h2 className='text-center line-clamp-2 text-sm'>{suggestion?.name}</h2>
                        {/* <p>{suggestion?.description}</p> */}
                    </div>
                   )
                })}
            </div>
        </div>
    )
}

export default Hero




