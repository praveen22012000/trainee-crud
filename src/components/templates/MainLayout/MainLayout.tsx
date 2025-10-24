
import React from 'react'
import Header from '../../organisms/Header/Header';
import Footer from '../../organisms/Footer/Footer';
import './MainLayout.css';

type MainLayoutProps = {
    children:React.ReactNode;
}

const MainLayout:React.FC<MainLayoutProps> = ({children}) => {
  return (
    <div>
            <Header></Header>
                <main className='main'>{children}</main>
            <Footer></Footer>
    </div>
      
    
  )
}

export default MainLayout