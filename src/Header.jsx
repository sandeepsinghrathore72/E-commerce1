import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import axios from 'axios'
import { LazyLoadImage } from 'react-lazy-load-image-component'
import 'react-lazy-load-image-component/src/effects/opacity.css';
import { useNavigate } from 'react-router-dom'
import UseTheame from './UseTheame'
const Header = ({ children }) => {
    const{theame,toggle}=UseTheame()
    const navigate = useNavigate()

    const [apidata, setApidata] = useState([])
    const [loading, setLoading] = useState(false)
    const [inputdata, setInputdata] = useState("")
    const [sort, setSort] = useState("")
    const [cartdata, setCartdata] = useState([])
    const [cartclick, setCartclick] = useState(false)
    const[changetheame,setChangetheame]=useState("")


    useEffect(() => {
        fetchapi()
    }, [])

    const fetchapi = async () => {
        const result = await axios('https://dummyjson.com/products')
        setApidata(result.data.products)
        setLoading(true)
    }

    const filterdata = apidata.filter((item) => item.title.toLowerCase().includes(inputdata.toLowerCase()) || item.category.toLowerCase().includes(inputdata.toLowerCase()) || item.description.toLowerCase().includes(inputdata.toLowerCase()))



    // const islogin = JSON.parse(sessionStorage.getItem("logindata"))
    // const checkprotectroute = () => {
    //     if (!islogin) {
    //         alert("please first login")
    //         return <Navigate to="/login" replace />;
    //     } else {
    //         return
    //     }
    // }

    const sorting = () => {
        // checkprotectroute()

        if (sort === 'Price Low to Heigh') {
            return [...filterdata].sort((a, b) => a.price - b.price)
        } else if (sort === 'Price Heigh to Low') {
            return [...filterdata].sort((a, b) => b.price - a.price)
        } else if (sort === 'A - Z') {
            return [...filterdata].sort((a, b) => a.title.localeCompare(b.title))
        } else if (sort === 'Z - A') {
            return [...filterdata].sort((a, b) => b.title.localeCompare(a.title))
        } else if (sort === 'Stock') {
            return [...filterdata].sort((a, b) => b.stock - a.stock)
        } else if (sort === 'Rating Low to Heigh') {
            return [...filterdata].sort((a, b) => a.reviews[0].rating - b.reviews[0].rating)
        } else if (sort === 'Rating Heigh to Low') {
            return [...filterdata].sort((a, b) => b.reviews[0].rating - a.reviews[0].rating)
        } else {
            return filterdata
        }
    }

    const addcart = (item) => {
        // checkprotectroute()
        const userlogin = JSON.parse(sessionStorage.getItem("logindata"))
        if (userlogin === null) {
            alert("Please First Login")
            navigate("/login")
        }
        if (cartdata.some((x) => x.id === item.id)) {
            setCartdata(cartdata.filter((x) => x !== item))
        } else {
            setCartdata([...cartdata, item])
        }
        //    setCartbutton(!cartbutton)
    }

    const clickthecart = () => {
        const userlogin = JSON.parse(sessionStorage.getItem("logindata"))
        if (userlogin === null) {
            alert("Please First Login")
            navigate("/login")
        }
        setCartclick(!cartclick)
    }

    // const theamechange=()=>{
    //     setChangetheame(!changetheame)
    // }
    useEffect(()=>{
    //  const thm=JSON.parse(localStorage.getItem("theamecolor"))
     setChangetheame(theame)
    
    },[theame])
//  const thm=JSON.parse(localStorage.getItem("theamecolor"))
//       setChangetheame(thm)
    return (
        <div  >
            {/*header*/}
            <div className={changetheame==="black" ? 'bg-black h-15 flex flex-wrap fixed w-full text-white' : 'bg-white h-15 flex flex-wrap fixed w-full'}>

                {changetheame==="black"  ? ((<img src="/logowhite.png" alt="ShopNexa Logo" style={{ width: "150px", paddingLeft: "40px", height: "60px"}} />))  : (<img src="/logo.png" alt="ShopNexa Logo" style={{ width: "150px", paddingLeft: "40px", height: "60px", mixBlendMode: "multiply"}} />) }

                <input type="text" placeholder='Search products...' className={changetheame==="black" ? 'bg-black text-white h-10 w-120 mt-2.5 ml-75 rounded-2xl pl-5 pr-10 '  :  'bg-gray-100 h-10 w-120 mt-2.5 ml-75 rounded-2xl pl-5 pr-10 '} value={inputdata}
                    onChange={(e) => setInputdata(e.target.value)} />
                <img src="/searchicon.png" alt="" className='h-7 mt-3.5 ml-[-35px]' />


                <nav style={{ marginTop: "17px", marginLeft: "20vh" }}>
                    <button className='mr-8 font-bold hover:border-2 hover:bg-black hover:text-white hover:rounded-sm' onClick={()=>toggle()}>Change Theame</button>
                    <Link to={"/login"} ><b>Login </b></Link>/
                    <Link to={"/signup"}><b> Sign up</b> </Link>
                    <button onClick={() => clickthecart()} className='text-blue-700 ml-17 text-xl hover:bg-blue-100 hover:border-2xl   rounded-sm' > <b > Cart :- {cartdata.length} </b></button>
                    {/* <img src="/carticon.png" alt="carticon" /> */}
                </nav>
            </div>





            {/*center div */}
            <div className={changetheame==="black" ? 'flex pt-15 bg-black text-white' : 'flex pt-15 bg-white'}>

                {/*sidebar*/}
                <div className={changetheame==="black" ? 'w-[20%] bg-black text-white h-[90vh] fixed z-10 overflow-y-auto pl-5 pt-7' : 'w-[20%] bg-white h-[90vh] fixed z-10 overflow-y-auto pl-5 pt-7'}>
                    <h1 className='text-2xl font-bold'>Categories</h1>
                    <h1 className={changetheame==="black" ?'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200 hover:text-black' : 'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200'}>Men's Clothing</h1>
                    <h1 className={changetheame==="black" ? 'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200 hover:text-black'  :'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200'}>Women's Clothing</h1>
                    <h1 className={changetheame==="black" ? 'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200 hover:text-black'  :'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200'}>Electronics</h1>
                    <h1 className={changetheame==="black" ?  'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200 hover:text-black'  :'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200'}>Firnuture</h1>
                    <h1 className={changetheame==="black" ? 'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200 hover:text-black'   :'pt-2 pb-2 pl-7 mt-2 hover:bg-gray-200'}>Accessories</h1>

                </div>


                <div className={changetheame==="black" ? 'w-[80%]  y-auto bg-black text-white' : 'w-[80%]  y-auto bg-white' } >
                    <div className={changetheame==="black" ? 'h-15 w-[80%] fixed bg-black text-white  right-0 flex '  : 'h-15 w-[80%] fixed bg-white  right-0 flex '}>
                        <h1 className='pt-8 text-2xl pl-2 '><b>Sort by:- </b></h1>

                        <select className={changetheame==="black" ? " h-7 mt-8 ml-3 bg-black text-white      border rounded  " : " h-7 mt-8 ml-3 bg-gray-200 border rounded  hover:bg-gray-300"}
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}>

                            <option value="">Default</option>
                            <option value="Price Low to Heigh">Price Low to High</option>
                            <option value="Price Heigh to Low">Price High to Low</option>
                            <option value="A - Z">A - Z</option>
                            <option value="Z - A">Z - A</option>
                            <option value="Stock">Stock</option>
                            <option value="Rating Low to Heigh">Rating Low to Heigh</option>
                            <option value="Rating Heigh to Low">Rating Heigh to Low</option>

                        </select>

                        {/* <button className='mt-9  ml-5  bg-gray-200    hover:bg-gray-300 hover:border-black hover:border-2  ' onClick={() => sorting(setSort('Price Low to Heigh'))}><b>Price Low to Heigh</b></button> */}
                        {/* <button className='mt-9  ml-5  bg-gray-200 hover:bg-gray-300 hover:border-black hover:border-2' onClick={() => sorting(setSort('Price Heigh to Low'))}><b>Price Heigh to Low</b></button> */}
                        {/* <button className='mt-9  ml-5  bg-gray-200 hover:bg-gray-300 hover:border-black hover:border-2' onClick={() => sorting(setSort('A - Z'))}><b>A - Z</b></button> */}
                        {/* <button className='mt-9  ml-5  bg-gray-200 hover:bg-gray-300 hover:border-black hover:border-2' onClick={() => sorting(setSort('Z - A'))}><b>Z - A</b></button> */}

                        <button><img src="/shapeicon1.png" alt="shape" className='h-4 mt-10 ml-180 ' /></button>
                        <button><img src="/shapeicon2.png" alt="shape" className='h-4 mt-10 ml-10' /></button>
                    </div>

                    <div className='w-[100%]  mt-18 ml-[44vh] flex
                    flex-wrap'>

                        {loading ? (cartclick ? (cartdata.length > 0 ? (cartdata.map((item) =>

                            <div className="border-2 border-black m-2 p-2 w-[350px] h-[400px]">
                                <LazyLoadImage className='h-40 ml-14'
                                    src={item.images[0]}
                                    effect="opacity"

                                    wrapperProps={{
                                        style: { transitionDelay: "1s" },
                                    }}
                                /> <br />

                                <p className='w-80 h-50 mt-[-20px] ml-3' >
                                    <p > <b className='text-2xl'>{item.title} </b></p>
                                    <p ><b className='text-blue-500 text-3xl'>Price :-     {item.price}</b></p>
                                    <p className='text-2xl'>Category :- {item.category} </p>
                                    <p className='text-2xl'>Brand :- {item.brand} </p>
                                    <p>⭐⭐⭐⭐☆</p>
                                </p>

                                <div className='ml-8 mt-[-12px] '>
                                    <button onClick={() => addcart(item)}>{(<p className='bg-red-600 text-white h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px]    hover:bg-red-400'>Remove to Cart</p>)}</button>
                                    <button className={changetheame==="black" ? 'bg-black  text-white h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px] ml-12   hover:bg-gray-400' : 'bg-gray-300 text- h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px] ml-12   hover:bg-gray-400'}>Buy Now</button>

                                </div>


                            </div>
                        )) : (<h3 className='text-4xl pt-40 pb-60 pl-70'><b>Your ShopNexa Cart is empty</b></h3>)) : (sorting().map((item) =>

                            <div className="border-2 border-black m-2 p-2 w-[350px] h-[400px]">
                                <button onClick={() => navigate(`/product/${item.id}`)}>
                                    <LazyLoadImage className='h-44 ml-14'
                                        src={item.images[0]}
                                        effect="opacity"

                                        wrapperProps={{
                                            style: { transitionDelay: "1s" },
                                        }}
                                    />
                                </button> <br />

                                <p className='w-80 h-50 mt-[-20px] ml-3' >
                                    <p > <b className='text-2xl'>{item.title} </b></p>
                                    <p ><b className='text-blue-500 text-3xl'>Price :-     {item.price}</b></p>
                                    <p className='text-2xl'>Category :- {item.category} </p>
                                    <p className='text-2xl'>Brand :- {item.brand} </p>
                                    <p>⭐⭐⭐⭐☆</p>
                                </p>

                                <div className='ml-8 mt-[-12px]'>
                                    <button onClick={() => addcart(item)}>{(cartdata.some((x) => x.id === item.id)) ? (<p className='bg-red-600 text-white h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px]    hover:bg-red-400'>Remove to Cart</p>) : (<p className='bg-blue-600 text-white h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px]    hover:bg-blue-400'>Add to Cart</p>)}</button>
                                    <button className={changetheame==="black" ? 'bg-black text-white h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px] ml-12   hover:bg-gray-400' :  'bg-gray-300 text- h-8 pt-1 pb-1 pl-2 pr-2 rounded-[8px] ml-12   hover:bg-gray-400'}>Buy Now</button>

                                </div>


                            </div>
                        ))) : (<div className="flex items-center ml-100 mb-50 w-full h-[70vh]">
                            <div className="w-12 h-12 border-4 border-black border-dashed rounded-full animate-spin"></div>
                        </div>)}


                    </div>
                </div>
            </div>




            {/*footer*/}
            <div className=' bg-black w-full relative z-50'>
                <h2 className='text-1.5xl text-white flex pr-5 pt-10 gap-6'>
                    <h2>ShopNexa</h2>
                    <h2>Customer Service</h2>
                    <h2>Policies & Info</h2>
                    <h2>Stay Connected</h2>
                </h2>
                <h5 className='flex mt-3 text-white'>
                    <h2 className='pl-25'>ShopNexa</h2>
                    <p className=' text-xl pl-31 pt-2'>Contacts Us</p>
                    <p className='text-xl pl-63 pt-2'>Privacy Policy</p>
                    <img src="/facebook.png" alt="facebook" className='h-10 pl-48 mt-4' />
                    <img src="/instagram.png" alt="instagram" className='h-10 pl-5 mt-4' />
                    <img src="/twitter.png" alt="twitter" className='h-10 pl-5 mt-4' />
                </h5>
                <h5 className='text-white flex'>
                    <p className='pl-50'>Your Next Shopping <br />Destination</p>
                    <p className='pl-30'>FAQs</p>
                    <p className='pl-80'>Terms & Conditiond</p>
                </h5>
                <h5 className='text-white flex'>
                    <p className='pl-50 pt-4'>About Us</p>
                    <p className='pl-48'>Shipping & Delivery</p>
                    <p className='pl-55'>Return & Exchange</p>
                    <p className='pl-45 '>Get Exclusive Offers in <br />Your Inbox</p>

                </h5>
                <h5 className='text-white flex pb-30'>
                    <p className='pl-50 '>Careers</p>
                    <p className='pl-51'>Track Order</p>
                    <p className='pl-70'>Site Map</p>

                </h5>
            </div>
        </div>
    )
}

export default Header
