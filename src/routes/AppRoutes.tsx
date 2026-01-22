import { Navigate, Route, Routes } from 'react-router-dom'
import Notice from '../pages/notice/Notice'
import Login from '../pages/login/Login'
import Mainlayout from '../layouts/Mainlayout'
import FileServer from '../pages/fileServer/FileServer'

export default function AppRoutes() {
  const isLoggedIn = true;
  return (
    <Routes>
        <Route path="/login" element={<Login />} />
        {isLoggedIn ? (
        <Route element={<Mainlayout/>}>
          <Route index element={<Notice />} />
          <Route path="/notice" element={<Notice />} />
          <Route path="/fileServer" element={<FileServer />} />
        </Route>

        ) : (
          <Route path="*" element={<Navigate to="/login" replace />} />
        )}
      </Routes>
  )
}
