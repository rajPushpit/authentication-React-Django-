import React from 'react'
import { Link } from 'react-router-dom'
import {
  FaGithub,
  FaLinkedin,
  FaTwitter
} from 'react-icons/fa'

const Footer = () => {

  return (
    <>
      <footer
        className="mt-5"
        style={{
          background:
            'linear-gradient(135deg, #020617 0%, #0f172a 40%, #1e293b 100%)',
          borderTop: '1px solid rgba(255,255,255,0.1)'
        }}
      >

        <div className="container py-5">

          <div className="row gy-4 align-items-center">

            {/* LEFT SIDE */}
            <div className="col-lg-6 text-center text-lg-start">

              <h3 className="text-info fw-bold mb-3">
  🔐 AuthSystem
</h3>

              <p
                className="text-secondary mb-0"
                style={{
                  maxWidth: '500px',
                  lineHeight: '1.8'
                }}
              >
                Secure authentication system built using
                React.js, Django REST Framework, JWT, and MySQL
                to provide user registration, login, and protected access.
              </p>

            </div>

            {/* RIGHT SIDE */}
            <div className="col-lg-6">

              <div
                className="d-flex flex-column align-items-center align-items-lg-end"
              >

                {/* SOCIAL ICONS */}
                <div className="d-flex gap-3 mb-3">

                  <Link
                    to="#"
                    className="btn btn-outline-info rounded-circle"
                  >
                    <FaGithub />
                  </Link>

                  <Link
                    to="#"
                    className="btn btn-outline-info rounded-circle"
                  >
                    <FaLinkedin />
                  </Link>

                  <Link
                    to="#"
                    className="btn btn-outline-info rounded-circle"
                  >
                    <FaTwitter />
                  </Link>

                </div>

                {/* COPYRIGHT */}
                <p className="text-light mb-0 text-center text-lg-end">

                  © {new Date().getFullYear()} — Built with ❤️ by{' '}

                  <span className="text-info fw-semibold">
                    Pushpit
                  </span>

                </p>

              </div>

            </div>

          </div>

        </div>

      </footer>
    </>
  )
}

export default Footer