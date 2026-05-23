import { Button, Input, Stack, VStack, Avatar, Dialog, Portal, CloseButton,Field } from '@chakra-ui/react'
import { useState } from 'react'
import axios from 'axios'
import {Toaster, toaster } from './ui/toaster'

const API = "http://localhost:5000"

export default function EditProfileModal({ isOpen, onClose,setIsAuthenticated, setUser,user,form,setForm }) {
  // const user = JSON.parse(localStorage.getItem('user') || '{}')
 

  const handleSubmit = async () => {
    try {
     if(Object.values(form).some(value=>!value)){
      toaster.create({description:"all fields are required",type:"error"})
      return
     }
    
      
      const token = localStorage.getItem('token')
     const res= await axios.put(`${API}/api/user/me`, form, { headers: { Authorization: `Bearer ${token}` } })
      localStorage.setItem('user', JSON.stringify({ ...user, name: `${form.firstName} ${form.lastName}`, email: form.email }))
      setIsAuthenticated(true)

      setUser(res.data.user)
      toaster.create({ description: 'Profile updated!', type: 'success' })
      onClose()
      
    } catch (err) {
      toaster.create({ description: `${err?.response?.message||"update failed"}`, type: 'error' })
    }
  }

  return (
    <>
    <Toaster/>
    <Dialog.Root lazyMount open={isOpen} onOpenChange={(e) => {
      !e.open && onClose();
    
      

      
    }}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content borderRadius="2xl">
            <Dialog.Header>
              <Dialog.Title>Edit Profile</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb={8}>
              
              <VStack spacing={6}>
                {/* <Avatar size="xl" name={`${form.firstName} ${form.lastName}`} bg="blue.600" /> */}
                
                <Avatar.Root size="2xl" bg="white">
               <Avatar.Fallback name={`${form.firstName} ${form.lastName}`}  />
                 
               </Avatar.Root>
          
                <Stack spacing={4} w="full">
                  
                  <Input name="firstName" placeholder="First Name" value={form.firstName} onChange={e => setForm({...form, firstName: e.target.value})} required/>
                  <Input name="lastName" placeholder="Last Name" value={form.lastName } onChange={e => setForm({...form, lastName: e.target.value})} required />
                  <Input name="email" type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required/>
                  <Button onClick={handleSubmit} colorScheme="blue" borderRadius="full">Save Changes</Button>
                  
                </Stack>
              </VStack>
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
    </>
  )
}