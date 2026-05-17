import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTranslation } from 'next-i18next';
import cn from 'classnames';
import { ROUTES } from '@utils/routes';
import { useUI } from '@contexts/ui.context';
import { siteSettings } from '@settings/site-settings';
import { addActiveScroll } from '@utils/add-active-scroll';
import Container from '@components/ui/container';
import Logo from '@components/ui/logo';
import HeaderMenu from '@components/layout/header/header-menu';
import Search from '@components/common/search';
import UserIcon from '@components/icons/user-icon';
import SearchIcon from '@components/icons/search-icon';
import { useModalAction } from '@components/common/modal/modal.context';
import useOnClickOutside from '@utils/use-click-outside';
import Delivery from '@components/layout/header/delivery';
const AuthMenu = dynamic(() => import('./auth-menu'), { ssr: false });
const CartButton = dynamic(() => import('@components/cart/cart-button'), {
  ssr: false,
});
import { getName, getToken } from "../../../utils/auth-check"
import { listOfCategoryApi } from 'src/api/productApi';
import capitalizeFilter from '@utils/filters';
type DivElementRef = React.MutableRefObject<HTMLDivElement>;
const { site_header } = siteSettings;

const Header: React.FC = () => {
  const { t } = useTranslation('common');
  const isToken = getToken()
  const name = getName()
  const [userName, setUserName] = useState<string | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(Boolean);
  const [menuItems, setMenuItems] = useState(site_header.menu);
  const {
    displaySearch,
    displayMobileSearch,
    openSearch,
    closeSearch,
  } = useUI();
  const { openModal } = useModalAction();
  const siteHeaderRef = useRef() as DivElementRef;
  const siteSearchRef = useRef() as DivElementRef;
  addActiveScroll(siteHeaderRef, 40);
  useOnClickOutside(siteSearchRef, () => closeSearch());
  function handleLogin() {
    openModal('LOGIN_VIEW');
  }

  useEffect(() => {
    if (isToken != null && name != null) {
      setUserName(name)
      setIsAuthorized(true);
    } else {
      setUserName(null)
      setIsAuthorized(false);
    }
  }, [isToken, name])

  useEffect(() => {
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
  }, [])


  return (
    <header
      id="siteHeader"
      ref={siteHeaderRef}
      className={cn(
        'header-two sticky-header sticky top-0 z-20 lg:relative w-full h-16 lg:h-auto',
        displayMobileSearch && 'active-mobile-search'
      )}
    >
      <div className="z-20 w-screen transition-all duration-200 ease-in-out innerSticky lg:w-full body-font bg-fill-secondary">
        <Search
          searchId="mobile-search"
          className="top-bar-search hidden lg:max-w-[600px] absolute z-30 px-4 md:px-6 top-1"
        />
        <Container className="flex items-center justify-between h-16 py-3 top-bar lg:h-auto">
          <Logo className="logo -mt-1.5 md:-mt-1" />
          <Search
            searchId="top-bar-search"
            className="hidden lg:flex lg:max-w-[650px] 2xl:max-w-[800px] lg:ltr:ml-7 lg:rtl:mr-7 lg:ltr:mr-5 lg:rtl:ml-5"
          />
          <div className="flex shrink-0 -mx-2.5 xl:-mx-3.5">
            <CartButton className="hidden lg:flex mx-2.5 xl:mx-3.5" />
            <div className="items-center hidden lg:flex shrink-0 mx-2.5 xl:mx-3.5">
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
        <div className="hidden navbar bg-brand-light lg:block">
          <Container className="flex items-center justify-between h-16">
            <Logo className="w-0 transition-all duration-200 ease-in-out opacity-0 navbar-logo" />
            <HeaderMenu
              data={menuItems}
              className="flex transition-all duration-200 ease-in-out"
            />
            {displaySearch && (
              <div className="absolute top-0 left-0 flex items-center justify-center w-full h-full px-4 sticky-search">
                <Search
                  ref={siteSearchRef}
                  className="max-w-[780px] xl:max-w-[830px] 2xl:max-w-[1000px]"
                />
              </div>
            )}
            <div className="flex items-center ltr:ml-auto rtl:mr-auto shrink-0">
              <Delivery />
              <div className="flex items-center w-0 py-4 overflow-hidden transition-all duration-200 ease-in-out opacity-0 navbar-right">
                <button
                  type="button"
                  aria-label="Search Toggle"
                  onClick={() => openSearch()}
                  title="Search toggle"
                  className="flex items-center justify-center w-12 h-full transition duration-200 ease-in-out outline-none ltr:mr-6 rtl:ml-6 md:w-14 hover:text-heading focus:outline-none"
                >
                  <SearchIcon className="w-[22px] h-[22px] text-brand-dark text-opacity-40" />
                </button>
                <CartButton />
                <div className="flex items-center shrink-0 ltr:ml-7 rtl:mr-7">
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
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
};

export default Header;
