import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslation } from 'next-i18next';
import { siteSettings } from '@settings/site-settings';
import { ROUTES } from '@utils/routes';
import { useUI } from '@contexts/ui.context';
import { addActiveScroll } from '@utils/add-active-scroll';
import Container from '@components/ui/container';
import Logo from '@components/ui/logo';
import UserIcon from '@components/icons/user-icon';
import MenuIcon from '@components/icons/menu-icon';
import HeaderMenu from '@components/layout/header/header-menu';
import { useModalAction } from '@components/common/modal/modal.context';
import cn from 'classnames';
import Search from '@components/common/search';
import { getName, getToken } from '@utils/auth-check';
import { listOfCategoryApi } from 'src/api/productApi';
import capitalizeFilter from '@utils/filters';
const AuthMenu = dynamic(() => import('./auth-menu'), { ssr: false });
const CartButton = dynamic(() => import('@components/cart/cart-button'), {
  ssr: false,
});

type DivElementRef = React.MutableRefObject<HTMLDivElement>;
const { site_header } = siteSettings;

const Header: React.FC = () => {
  const { openSidebar, displayMobileSearch } = useUI();
  const { openModal } = useModalAction();
  const { t } = useTranslation('common');
  const [menuItems, setMenuItems] = useState(site_header.menu);
  const siteHeaderRef = useRef() as DivElementRef;
  addActiveScroll(siteHeaderRef);
  function handleLogin() {
    openModal('LOGIN_VIEW');
  }
  function handleMobileMenu() {
    return openSidebar();
  }
  const isToken = getToken();
  const name = getName()
  const [userName,setUserName] = useState<string|null>(null);
  const [isAuthorized, setIsAuthorized] = useState(Boolean);

  useEffect(()=>{
    if (isToken != null && name != null) {
      setUserName(name)
      setIsAuthorized(true);
    } else {
      setUserName(null)
      setIsAuthorized(false);
    }
  }, [isToken,name]);

  useEffect(()=>{
    listOfCategoryApi()
      .then((categories) => {
        const newMenuItems = categories.data.slice(0, 5).map((category: { id: number, category_name: string }, index: number) => ({
          id: index + 7,
          path: ROUTES.SEARCH,
          label: capitalizeFilter(category?.category_name),
          query: { category: category.category_name }
        }));
        setMenuItems([...site_header.menu, ...newMenuItems]);
      })
      .catch((error) => {
        setMenuItems(site_header.menu)
      });
  }, []);

  return (
    <header
      id="siteHeader"
      ref={siteHeaderRef}
      className={cn(
        'header-one w-full h-16 lg:h-20 z-30 sticky top-0',
        displayMobileSearch && 'active-mobile-search'
      )}
    >
      <div className="z-20 w-full h-16 transition duration-200 ease-in-out innerSticky body-font bg-brand-light lg:h-20">
        <Search className="top-bar-search lg:max-w-[600px] absolute z-30 px-4 md:px-6 top-1" />
        <Container className="flex items-center justify-between w-full h-full">
          <div className="flex shrink-0">
            <button
              aria-label="Menu"
              className="flex-col items-center justify-center hidden outline-none menuBtn ltr:mr-5 rtl:ml-5 lg:flex xl:hidden shrink-0 focus:outline-none"
              onClick={handleMobileMenu}
            >
              <MenuIcon />
            </button>
            <Logo className="-mt-1" />
          </div>

          <HeaderMenu
            data={menuItems}
            className="hidden xl:flex md:ltr:pl-6 md:rtl:pr-6 xl:ltr:pl-10 xl:rtl:pr-10"
          />
          <div className="flex shrink-0 -mx-2.5 xl:-mx-3.5">
            <CartButton className="hidden lg:flex xl:mx-3.5 mx-2.5" />
            <div className="items-center hidden lg:flex shrink-0 xl:mx-3.5 mx-2.5">
              <UserIcon className="text-brand-dark text-opacity-40" />
              <AuthMenu
                isAuthorized={isAuthorized}
                href={ROUTES.ACCOUNT}
                btnProps={{
                  children: t('text-sign-in'),
                  onClick: handleLogin,
                }}
              >
                {userName}
              </AuthMenu>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
};

export default Header;
