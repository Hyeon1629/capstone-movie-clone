import React, { useState } from 'react';
import LeftMenu from './Sections/LeftMenu';
import RightMenu from './Sections/RightMenu';
import { Drawer, Button, Icon } from 'antd';
import './Sections/Navbar.css';

function NavBar() {
  const [visible, setVisible] = useState(false);
  const [searchVisible, setSearchVisible] = useState(false);

  const showDrawer = () => { setVisible(true); };
  const onClose = () => { setVisible(false); };
  const toggleSearch = () => { setSearchVisible(!searchVisible); };

  return (
    <nav className="menu" style={{ position: 'fixed', zIndex: 5, width: '100%' }}>
      <div className="menu__logo">
        <a href="/">MyMovieApp</a>
      </div>
      
      <div className="menu__container">
        {/* 왼쪽 메뉴 (Home 등) */}
        <div className="menu_left">
          <LeftMenu mode="horizontal" />
        </div>
        
        {/* 오른쪽 메뉴 그룹 (돋보기 + 로그인/로그아웃) */}
        <div className="menu_right">
          {/* 돋보기 아이콘을 RightMenu보다 먼저 배치하면 로그인 버튼 왼쪽에 놓입니다 */}
          <div 
            style={{ display: 'inline-block', cursor: 'pointer', verticalAlign: 'top' }} 
            onClick={toggleSearch}
          >
            <Icon type="search" style={{ fontSize: '20px', color: 'black', padding: '19px 15px' }} />
          </div>
          
          {/* 로그인, 로그아웃 버튼 (RightMenu) */}
          <div style={{ display: 'inline-block' }}>
            <RightMenu mode="horizontal" />
          </div>
        </div>

        {/* 모바일용 버튼 */}
        <Button className="menu__mobile-button" type="primary" onClick={showDrawer}>
          <Icon type="align-right" />
        </Button>
        
        <Drawer
          title="Menu"
          placement="right"
          className="menu_drawer"
          closable={false}
          onClose={onClose}
          visible={visible}
        >
          <LeftMenu mode="inline" />
          <RightMenu mode="inline" />
        </Drawer>
      </div>

      {/* 검색창 영역 (변경 없음) */}
      {searchVisible && (
        <div className="search_bar_container">
          <div className="search_bar_wrapper">
            <input 
              type="text" 
              placeholder="Write the movie name" 
              className="search_input"
              autoFocus
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  window.location.href = `/?search=${e.target.value}`;
                }
              }}
            />
            <Icon type="close" className="search_close_icon" onClick={toggleSearch} />
          </div>
        </div>
      )}
    </nav>
  )
}

export default NavBar