"use client"
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { THEME_NAME_LIST, THEMES } from '@/data/Themes'
import { Camera, Share, Sparkles } from 'lucide-react'
import React, { useState } from 'react'

const SettingsSection = () => {

    const [selectedTheme, setSelectedTheme] = useState<string>('AURORA_INK');
    const [ProjectName, setProjectName] = useState<string>('');

    const [userNewScreenInput, setUserNewScreenInput] = useState<string>('');
    return (
        <div className='w-[300px] h-[90vh] border-r'>
            <h2 className='font-medium text-lg'>Settings</h2>

            <div className='mt-3'>
                <h2 className='text-sm'>Project Name</h2>
                <Input placeholder='Project Name' value={ProjectName} onChange={(e) => setProjectName(e.target.value)} />
            </div>

            <div className='mt-5'>
                <h2 className='text-sm'>Generate new Screen</h2>
                <Textarea placeholder='Enter prompt to generate screen using AI' value={userNewScreenInput} onChange={(e) => setUserNewScreenInput(e.target.value)} />
                <Button size={'sm'} className='mt-2 w-full'>  <Sparkles /> Generate With AI</Button>
            </div>


            <div className='mt-5'>
                <h2 className='text-sm'>Themes</h2>
                <div className='h-[200px] overflow-auto' >
                    <div>
                        {THEME_NAME_LIST.map((theme, index) => {
                            return (
                                <div className={`p-3 border rounded-xl mb-2 
                            ${theme === selectedTheme && 'border-primary bg-primary/20'}
                            `}
                                    onClick={() => setSelectedTheme(theme)}
                                >
                                    <h2>{theme}</h2>

                                    <div className='flex gap-2'>


                                        <div className={`h-4 w-4 rounded-full `}
                                            style={{ backgroundColor: THEMES[theme].primary }}
                                        />
                                        <div className={`h-4 w-4 rounded-full`}
                                            style={{ backgroundColor: THEMES[theme].secondary }}

                                        />

                                        <div className={`h-4 w-4 rounded-full`}
                                            style={{ backgroundColor: THEMES[theme].accent }}

                                        />
                                        <div className={`h-4 w-4 rounded-full`}
                                            style={{ backgroundColor: THEMES[theme].background }}

                                        />

                                        <div
                                            className={`h-4 w-4 rounded-full`}
                                            style={{ 
                                                background: `liner-gradient(
                                                135deg,
                                                ${THEMES[theme].background},
                                                ${THEMES[theme].primary},
                                                ${THEMES[theme].accent})`,  
                                            }}
                                        />

                                    </div>

                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>



            <div className='mt-5'>
                <h2 className='text-sm mb-1'>Extras</h2>

                <div className='flex gap-3'>
                    <Button size={'sm'} variant={'outline'} className='mt-2 '>  <Camera />ScreenShot</Button>
                    <Button size={'sm'} variant={'outline'} className='mt-2 '>  <Share />Share</Button>

                </div>

            </div>



        </div>
    )
}

export default SettingsSection