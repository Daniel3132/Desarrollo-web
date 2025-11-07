import React from 'react';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { loginEmailPassAsync, loginFacebook, loginGoogle } from '../redux/actions/actionLogin';
import { Link } from 'react-router-dom';

//----------------Validacion de cada input -----------
const SignupSchema = Yup.object().shape({


    email: Yup.string()
        .email('debe ser de tipo email, ex. ana@gmail.com')
        .min(5, 'El Correo es muy corto')
        .max(50, 'excede el maximo')
        .required('Correo Obligatorio'),

    pass: Yup.string()
        .min(5, 'Mínimo 5 caracteres')
        .max(10, 'Máximo 10')
        .required('La contraseña es obligatoria')
});



export const Login = () => {

    const dispatch = useDispatch()

    const handleGoogle = () => {
        dispatch(loginGoogle())
    }

    const handleFacebook = () => {
        dispatch(loginFacebook())
    }


    return (

        <div className='Cont'>
            <Formik
                initialValues={
                    {
                        email: '',
                        pass: '',
                    }
                }
                validationSchema={SignupSchema}
                onSubmit={values => {
                    console.log(values)
                    dispatch(loginEmailPassAsync(values.email, values.pass))
                }}
            >
                {({ errors, touched, handleSubmit, handleChange, handleReset }) => (
                    <Form
                        className='formulario'>

                        <h2>Iniciar sesión</h2>

                        <Field name="email" placeholder="Correo Electronico" type="email" style={{ margin: "2%" }} />
                        {errors.email && touched.email ?
                            (<div>{errors.email}</div>) : null}

                        <Field name="pass" placeholder="Contraseña" type="password" style={{ margin: "2%" }} />
                        {errors.pass && touched.pass ?
                            (<div>{errors.pass}</div>) : null}

                        <button type="submit" >Enviar</button>
                        <Link to="/register">¿Aún no te has registrado?</Link>
                    </Form>
                )}
            </Formik>
        </div>
    );
} 
