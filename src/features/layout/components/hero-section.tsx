'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { motion, MotionConfig } from 'framer-motion';
import { useHydrated } from '@/hooks/use-hydrated';

const HERO_IMAGE =
  'https://picsum.photos/seed/hobbyfind-hero/1200/800';

const heroContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: 'easeOut',
    },
  },
};

export function HeroSection() {
  const { data: session, status } = useSession();
  const hydrated = useHydrated();

  return (
    <MotionConfig reducedMotion="never">
      <section className="relative overflow-hidden bg-gradient-to-br from-neutral-light to-white py-20 md:py-32">
        <motion.div
          className="pointer-events-none absolute inset-0"
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: hydrated ? 0.07 : 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>

        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            className="max-w-4xl mx-auto"
            variants={heroContainerVariants}
            initial="hidden"
            animate={hydrated ? 'visible' : 'hidden'}
          >
            <motion.div className="mb-6" variants={heroItemVariants}>
              <div className="inline-flex items-center gap-2 bg-brand-red/10 text-brand-red rounded-full px-4 py-2 mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Find Your Hobby.</span>
              </div>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-neutral-dark"
              variants={heroItemVariants}
            >
              새로운 취미를 발견하고,
              <br />
              <span className="text-brand-red">나만의 관심사</span>를 찾아보세요
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl mb-8 text-gray-600 max-w-2xl mx-auto leading-relaxed"
              variants={heroItemVariants}
            >
              운동형, 지능형, 예술형 취미 중에서 당신에게 맞는 취미를 발견하고,
              로그인하면 관심 있는 취미를 북마크하여 관리할 수 있습니다.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
              variants={heroItemVariants}
            >
              <Button
                asChild
                size="lg"
                className="bg-brand-red hover:bg-brand-red/90 text-white px-8 py-3 text-lg rounded-full"
              >
                <Link href="#hobbies" className="flex items-center gap-2">
                  취미 탐색하기
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>

              {status === 'loading' ? (
                <div className="w-32 h-12 bg-gray-200 rounded-full animate-pulse" />
              ) : !session ? (
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white px-8 py-3 text-lg rounded-full"
                >
                  <Link href="/signup">회원가입</Link>
                </Button>
              ) : null}
            </motion.div>

            <motion.div
              className="grid grid-cols-3 gap-8 max-w-md mx-auto"
              variants={heroItemVariants}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-red mb-1">18</div>
                <div className="text-sm text-gray-600">다양한 취미</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-teal mb-1">3</div>
                <div className="text-sm text-gray-600">카테고리</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-brand-gold mb-1">∞</div>
                <div className="text-sm text-gray-600">가능성</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
