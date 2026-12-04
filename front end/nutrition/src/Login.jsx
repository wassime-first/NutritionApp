import {useState} from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import axios from './api/axios.js';
import {useNavigate} from 'react-router-dom';
import CircularProgress from "@mui/material/CircularProgress";
import Paper from '@mui/material/Paper';
import {Typography} from "@mui/material";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Food from "../public/images/food.svg";
import Welcome from "./assets/sounds/welcome.mp3"



function Login({setLoggedIn, setUser, loggedIn}) {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [login, setLogin] = useState(true);
    const [openNotification, setOpenNotification] = useState(false);
    const [errMessage, setErrMessage] = useState('');
    const welcom = new Audio(Welcome)

    function handleChange(e) {
        let n = e.target.name;
        let value = e.target.value;
        if (n === "name") {
            setName(value);
        } else if (n === "email") {
            setEmail(value);
        } else if (n === "password") {
            setPassword(value);
        }

    }

    async function handleSubmit(e) {
        setLoading(true);
        try {
            let response;
            if (login) {
                response = await axios.post('/api/login', {

                    email,
                    password
                })
            } else if (!login) {
                response = await axios.post('/api/signup', {
                    name,
                    email,
                    password
                })
            }
            if (response.data.error) {
                setErrMessage(response.data.error)
                setOpenNotification(true);
                if (response.data.error === "User already exists") {
                    setLogin(true)
                }

            } else if (response.data) {
                setLoggedIn(true)
                setUser(response.data)
                if (login) {
                    welcom.currentTime= 0
                    await welcom.play()
                    navigate("/home", {
                        state: {
                            goal: response.data.calorie_goal,
                        }
                    })
                } else {
                    welcom.currentTime= 0
                    await welcom.play()
                    navigate("/calculator", {

                    })

                }

            } else {
                navigate("/login")
            }

        } catch (error) {
            if (error.response) {
                setErrMessage(error.response.data.error || "Something went wrong");
            } else {
                setErrMessage("Server connection failed");
            }

            setOpenNotification(true)
        } finally {
            setLoading(false);
        }
    }


    return (
        <main>
            {!loggedIn ?
                <Box
                    sx={{
                        borderRadius: 1,
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'column',
                        gap: '1rem',
                        backgroundImage:"url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSQWUWsdzUiblS7srgE93imDNVDsOR_l9ggOKl4utS_A&s=10')",


                    }}
                >
                    {loading ? <CircularProgress/> :
                        <Card variant="outlined" sx={{
                            m:5,
                            maxWidth: {sm: 700, xs: 300}, borderRadius: 5,backgroundColor: 'rgba(22, 163, 106, .22)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',

                        }}>
                            <CardContent sx={{

                            }}>
                                <Stack sx={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    flexDirection: 'column',
                                    gap: '1rem',

                                }} spacing={2}>

                                    <h1> <img style={{width:40}} src={Food}/> FoodStation</h1>

                                    {!login &&
                                        <TextField
                                            sx={{
                                                width: {xs: 250, sm: 500},
                                            }}
                                            onChange={handleChange}
                                            name="name"
                                            value={name}
                                            id="outlined-basic"
                                            label="User Name"
                                            variant="outlined"/>

                                    }
                                    <TextField
                                        sx={{
                                            width: {xs: 250, sm: 500},
                                        }}
                                        onChange={handleChange}
                                        id="outlined-basic"
                                        label="Email"
                                        variant="outlined"
                                        type="email"
                                        name="email"
                                        value={email}/>


                                    <TextField
                                        sx={{
                                            width: {xs: 250, sm: 500},
                                        }}
                                        onChange={handleChange}
                                        name="password"
                                        value={password}
                                        id="outlined-password-input"
                                        label="Password"
                                        type="password"
                                        autoComplete="current-password"
                                    />
                                    <CardActions>
                                        <Button onClick={handleSubmit}
                                                variant="contained">{!login ? 'Sign up' : 'login'}</Button>
                                    </CardActions>
                                </Stack>

                            </CardContent>


                        </Card>}

                    <Divider sx={{width: 200}} style={{
                        borderColor: 'black',

                    }}  >
                        <Chip color={"primary"} label="or" size="small"/>
                    </Divider>
                    <CardActions>
                        <Button onClick={() => setLogin(!login)}
                                variant="contained">{login ? 'Sign up' : 'login'}</Button>
                    </CardActions>
                </Box> :
                <Box
                    sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        '& > :not(style)': {
                            m: 1,
                            width: 300,
                            height: 300,
                            borderRadius: 5
                        },
                    }}
                >

                    <Paper sx={{
                        display: "flex",
                        flexFlow: "column",
                        justifyContent: "center",
                        alignContent: "center",
                        alignItems: "center"
                    }} elevation={3}>

                        <Typography sx={{my: 3}}>

                            You're already logged in!
                        </Typography>
                        <Button onClick={() => navigate("/home")} color="success" variant="contained">Go home</Button>
                    </Paper>
                </Box>
            }

            <Snackbar
                open={openNotification}
                autoHideDuration={5000}
                onClose={(event, reason) => {
                    if (reason === 'clickaway') {
                        return;
                    }
                    setOpenNotification(false)
                }}
                message={errMessage}
                anchorOrigin={{vertical: "bottom", horizontal: "center"}}

            >
                <Alert
                    onClose={(event, reason) => {
                        if (reason === 'clickaway') {
                            return;
                        }

                        setOpenNotification(false);
                    }}
                    severity={"error"}
                    variant="filled"
                    sx={{width: '100%'}}
                >
                    {errMessage}
                </Alert>
            </Snackbar>
        </main>
    )
}

export default Login