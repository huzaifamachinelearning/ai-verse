import { Button, Input, InputGroup, Stack, HStack, Text, VStack, Dialog, Portal, CloseButton } from '@chakra-ui/react'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Toaster,toaster } from './ui/toaster.jsx'

const API = 'http://localhost:5000'

export default function AuthModals({ type, isOpen, onClose, onSwitchToLogin, setIsAuthenticated, setUser }) {
  const navigate = useNavigate()
  const [show, setShow] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    setLoading(true)
    try {
      if (type === 'signup') {
        const res= await axios.post(`${API}/api/auth/register`, form)
        console.log("registering user")
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))
        setIsAuthenticated(true)
        setUser(res.data.user)
        toaster.create({ description: 'Account created! ', type: 'success' })

        onClose()
      } else {
        const res = await axios.post(`${API}/api/auth/login`, { email: form.email, password: form.password })
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('user', JSON.stringify(res.data.user))
        setIsAuthenticated(true)
        setUser(res.data.user)
        toaster.create({ description: 'Login successful!', type: 'success' })
        onClose()

        
      }
    } catch (err) {
      toaster.create({ description: err.response?.data?.message || `${err}`, type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
    <Dialog.Root lazyMount open={isOpen} onOpenChange={(e) => !e.open && onClose()}>
      <Portal>
        <Dialog.Backdrop bg="blackAlpha.700" backdropFilter="blur(10px)" />
        <Dialog.Positioner>
          <Dialog.Content borderRadius="2xl">
            <Dialog.Header textAlign="center" fontWeight="bold" fontSize="2xl">
              <Dialog.Title>{type === 'signup' ? 'Create Account' : 'Welcome Back'}</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb={8}>
              <VStack spacing={5}>
                {type === 'signup' && <Text color="gray.600">Join ToolHub to discover amazing AI tools</Text>}
                <Stack spacing={4} w="full">
                  {type === 'signup' && (
                    <HStack>
                      <Input name="firstName" placeholder="First Name" value={form.firstName} onChange={handleChange} size="lg" borderRadius="xl" bg="gray.50" />
                      <Input name="lastName" placeholder="Last Name" value={form.lastName} onChange={handleChange} size="lg" borderRadius="xl" bg="gray.50" />
                    </HStack>
                  )}
                  <Input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} size="lg" borderRadius="xl" bg="gray.50"  required/>
                  <InputGroup  endElement={<Button size="sm" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</Button>}>
                    <Input name="password" type={show ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={handleChange} size="lg" borderRadius="xl" bg="gray.50"/>

                  </InputGroup>
                  <Button onClick={handleSubmit} isLoading={loading} bg="brand.500" color="white" size="lg" borderRadius="full" height="56px">
                    {type === 'signup' ? 'Sign Up' : 'Log In'}
                  </Button>
                </Stack>

                {type === 'signup' && (
                  <HStack justify="center" spacing={1} pt={4}>
                    <Text color="gray.600">Already have an account?</Text>
                    <Button
                      variant="link"
                      color="blue.500"
                      onClick={() => {
                        console.log('Switching to login')
                          onSwitchToLogin()

                      }}
                      fontSize="sm"
                    >
                    Login
                    </Button>
                  </HStack>
                )}
              </VStack>
            </Dialog.Body>
            <Dialog.CloseTrigger asChild>
              <CloseButton size="sm" />
            </Dialog.CloseTrigger>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
    <Toaster/>
    </>
  )
}