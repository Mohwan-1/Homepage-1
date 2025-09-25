import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '@/components/ui/navigation-menu'
import { Menu, X, Youtube } from 'lucide-react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* 로고 */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
                <Youtube className="w-7 h-7 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-foreground">유튜브 시작하기</h1>
                <p className="text-sm text-muted-foreground">40대+ 중장년을 위한 유튜브 코칭</p>
              </div>
            </Link>
          </div>

          {/* 데스크탑 메뉴 */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList className="space-x-6">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#coaching" className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors">
                    코칭 프로그램
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#success" className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors">
                    성공 사례
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#guide" className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors">
                    가이드
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="#contact" className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors">
                    상담 신청
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* CTA 버튼 */}
          <div className="hidden md:flex items-center space-x-4">
            <Button asChild size="lg">
              <Link href="#contact">
                무료 상담 신청
              </Link>
            </Button>
          </div>

          {/* 모바일 메뉴 버튼 */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* 모바일 메뉴 */}
        {isMenuOpen && (
          <div className="md:hidden py-6 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="#coaching"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                코칭 프로그램
              </Link>
              <Link
                href="#success"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                성공 사례
              </Link>
              <Link
                href="#guide"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                가이드
              </Link>
              <Link
                href="#contact"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                상담 신청
              </Link>
              <Button asChild className="mt-4" size="lg">
                <Link href="#contact" onClick={() => setIsMenuOpen(false)}>
                  무료 상담 신청
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}