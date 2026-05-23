import ToolInfoOverview from '../components/ToolPageComponents/ToolInfoOverview'
import {Flex,Heading,Spinner,Center} from '@chakra-ui/react'
import axios from 'axios'
import {useLocation} from 'react-router'
import {useParams} from 'react-router-dom'
import {useState,useEffect} from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000'



export default function ToolPage({  isAuthenticated,
  setIsAuthenticated,
  user,
  setUser}){
    const {id}=useParams()
    const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  
    console.log("beginning of toolpage")
    const [data,setData]=useState(null)
    useEffect(() => {
      const fetchToolData = async () => {
        try {
          setLoading(true)
          // Replace with your actual API endpoint
          const response = await axios.get(`http://localhost:5000/api/tools/name/${id}`)
          setData(response.data)
        } catch (err) {
          setError(err.message)
          console.error('Error fetching tool data:', err)
          // Fallback to dummy data if API fails
          setData({
            name: "ContentGenius AI",
            tagline: "AI-Powered Content Creation Platform",
            description: "Transform your content creation process with advanced AI technology that generates, optimizes, and personalizes content at scale.",
            logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop",
            rating: 4.7,
            reviews: 1243,
            tags: ["AI Chatbots", "Content Creation", "Marketing"],
            socialMediaLinks: {
              youtube: "https://www.youtube.com/example",
              github: "https://github.com/example"
            },
            pricingPlan: "Freemium",
            overview: "An AI-powered content creation platform that helps you generate high-quality content at scale.",
            url: "https://example.com",
            image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=400&fit=crop",
            features: [
              {
                title: "Advanced Natural Language Processing",
                description: "Leverages state-of-the-art NLP models to understand context and generate human-like content across multiple languages and tones."
              },
              {
                title: "Multi-Format Content Generation",
                description: "Create blog posts, social media content, email campaigns, product descriptions, and marketing copy with a single platform."
              },
              {
                title: "SEO Optimization Built-In",
                description: "Automatically optimizes content for search engines with keyword integration, meta descriptions, and readability scoring."
              },
              {
                title: "Brand Voice Customization",
                description: "Train the AI on your brand guidelines to maintain consistent tone, style, and messaging across all generated content."
              },
              {
                title: "Collaboration & Workflow Tools",
                description: "Real-time collaboration features, approval workflows, and team management capabilities for seamless content production."
              },
              {
                title: "Analytics & Performance Tracking",
                description: "Track content performance with built-in analytics, A/B testing capabilities, and detailed insights on engagement metrics."
              }
            ],
            pros: [
              "Significantly reduces content creation time by up to 70%",
              "Consistently produces high-quality, engaging content",
              "Intuitive interface that requires minimal learning curve",
              "Excellent customer support with 24/7 availability",
              "Regular updates with new features and improvements"
            ],
            cons: [
              "Premium pricing may be steep for small businesses",
              "Occasional need for manual editing to perfect tone",
              "Limited integration with some niche platforms",
              "Can be overwhelming for users new to AI tools"
            ],
            uses: [
              {
                title: "Content Marketing",
                description: "Generate blog posts, articles, and long-form content for your website and marketing campaigns to attract and engage your target audience."
              },
              {
                title: "Social Media Management",
                description: "Create engaging social media posts, captions, and content calendars across multiple platforms to maintain consistent online presence."
              },
              {
                title: "E-commerce Product Descriptions",
                description: "Write compelling product descriptions, category pages, and promotional content that drives conversions and improves SEO."
              },
              {
                title: "Email Marketing Campaigns",
                description: "Craft personalized email sequences, newsletters, and promotional emails that resonate with your subscribers and boost open rates."
              },
              {
                title: "Ad Copy Creation",
                description: "Develop high-converting ad copy for Google Ads, Facebook Ads, and other advertising platforms to maximize ROI on your campaigns."
              }
            ],
            pricing: [
              {
                name: "Free Tier",
                price: "Free",
                description: "Experience Copilot with limited functionality, including up to 2,000 code completions and 50 chat requests per month."
              },
              {
                name: "Pro Tier",
                price: "$10/month",
                description: "Unlimited access starts at $10 per month, with a 30-day free trial.",
                popular: true
              },
              {
                name: "Business Tier",
                price: "$19/user/month",
                description: "Available for $19 per user per month, designed for teams."
              },
              {
                name: "Enterprise Tier",
                price: "$39/user/month",
                description: "Fully customized experiences at $39 per user per month."
              }
            ]
          })
        } finally {
          setLoading(false)
        }
      }
  
      fetchToolData()
    }, [id])
  
    if (loading) {
      return (
        <Center h="400px">
          <Spinner size="xl" color="blue.500" />
        </Center>
      )
    }
  
    if (error && !toolData) {
      return (
        <Center h="400px">
          <Text color="red.500">Error loading tool data: {error}</Text>
        </Center>
      )
    }
  
    if (!data) {
      return (
        <Center h="400px">
          <Text>No tool data found</Text>
        </Center>
      )
    }
  
    const authProps = {
      isAuthenticated,
      setIsAuthenticated,
      user,
      setUser,
    };
    
 

    return (
         <Flex direction="column" minH="100vh" width="100vw"> 
        
         
         { data&&<ToolInfoOverview toolData={data}  {...authProps}/>}
         

         </Flex>
    );
}