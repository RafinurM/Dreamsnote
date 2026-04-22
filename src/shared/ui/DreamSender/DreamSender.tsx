import { useCallback, useEffect, useRef, useState, type FC } from "react";
import style from "./DreamSender.module.scss";
import clsx from "clsx";
import { Dreamline } from "../Dreamline";
import { Cover } from "../Cover/Cover";
import { createDreamApi } from "../../../utils/dreamers-api";
import {
  dreamCreateSchema,
  type DreamCreateSchema,
} from "../../../utils/zod-schema";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { IDream } from "../../../types/dreams";
import { useUser } from "../../../store/use-user-store";
import { useSetupDreams } from "../../../store/use-dreams-store";

export const DreamSender: FC = () => {
  const [show, setShow] = useState(true);
  const [isVisible, setIsVisible] = useState(true);
  const user = useUser();
  const setupDreams = useSetupDreams();
  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid, isSubmitting, errors },
  } = useForm<DreamCreateSchema>({
    resolver: zodResolver(dreamCreateSchema),
    mode: "onChange",
  });
  const [position, setPosition] = useState({
    x: Math.max(0, (window.innerWidth - 400) / 2),
    y: Math.max(0, (window.innerHeight - 200) / 2),
  });

  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 480)
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const startDrag = (e: React.MouseEvent) => {
    if (isMobile) return;
    // Проверяем, что клик в зоне перетаскивания
    const isDragZoneClick =
      (e.target as HTMLElement).closest(`.${style.drag_zone}`) !== null;

    if (!isDragZoneClick) return;

    e.preventDefault();
    dragStart.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
    setIsDragging(true);
  };

  const onDrag = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || !dragStart.current) return;

      const containerWidth = 400;
      const containerHeight = 300;
      const maxX = window.innerWidth - containerWidth;
      const maxY = window.innerHeight - containerHeight;

      const newX = e.clientX - dragStart.current.x;
      const newY = e.clientY - dragStart.current.y;

      const boundedX = Math.max(0, Math.min(newX, maxX));
      const boundedY = Math.max(0, Math.min(newY, maxY));

      setPosition({ x: boundedX, y: boundedY });
    },
    [isDragging],
  );

  const stopDrag = useCallback(() => {
    setIsDragging(false);
    dragStart.current = null;
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener("mousemove", onDrag);
      document.addEventListener("mouseup", stopDrag);
    }
    return () => {
      document.removeEventListener("mousemove", onDrag);
      document.removeEventListener("mouseup", stopDrag);
    };
  }, [isDragging, onDrag, stopDrag]);

  const handleToggle = (): void => {
    setShow((prev) => !prev);
    setIsVisible((prev) => !prev);
  };

  const onSubmit: SubmitHandler<DreamCreateSchema> = async (
    data: Partial<IDream>,
  ) => {
    try {
      const userId = user ? user.id : 1;
      await createDreamApi({ ...data, userId, published: true });
      reset();
    } catch (e) {
      console.log("Error", e);
    } finally {
      setupDreams();
    }
  };
  // При монтировании компонента
  useEffect(() => {
    const saved = localStorage.getItem("formPosition");
    if (saved) {
      setPosition(JSON.parse(saved));
    }
  }, []);

  // При изменении позиции
  useEffect(() => {
    localStorage.setItem("formPosition", JSON.stringify(position));
  }, [position]);

  useEffect(() => {
    setupDreams();
  }, []);

  return (
    <>
      <div
        className={clsx(style.dream_sender, show && style.dream_closed)}
        style={{
          left: `${position.x}px`,
          top: isMobile ? `${0}px` : `${position.y}px`,
        }}
      >
        <div
          className={clsx(style.drag_zone, style.drag_top)}
          onMouseDown={startDrag}
        />
        {/* Зона перетаскивания — правая */}
        <div
          className={clsx(style.drag_zone, style.drag_right)}
          onMouseDown={startDrag}
        />
        {/* Зона перетаскивания — нижняя */}
        <div
          className={clsx(style.drag_zone, style.drag_bottom)}
          onMouseDown={startDrag}
        />
        {/* Зона перетаскивания — левая */}
        <div
          className={clsx(style.drag_zone, style.drag_left)}
          onMouseDown={startDrag}
        />
        <h3
          className={style.dream_header}
          onClick={handleToggle}
          onMouseDown={startDrag}
        >
          {isVisible ? `Отправить сон` : `Читать сны`}
          <div className={clsx(style.dream_header_container)}>
            <svg
              className={clsx(style.stroke)}
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                className={clsx(
                  style.stroke_up_act,
                  !show && style.stroke_active,
                )}
                strokeWidth="2"
                d="m18 18-6-6-6 6M18 12l-6-6-6 6"
              />
            </svg>
            <svg
              className={clsx(style.stroke)}
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                className={clsx(
                  style.stroke_down_act,
                  show && style.stroke_active,
                )}
                strokeWidth="2"
                d="m18 12-6 6-6-6M18 6l-6 6-6-6"
              />
            </svg>
          </div>
        </h3>
        <form
          className={clsx(style.form, show && style.form_closed)}
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <div
            className={clsx(
              style.textarea_wrapper,
              show && style.textarea_closed,
            )}
          >
            <input
              {...register("title")}
              id="title"
              maxLength={12}
              minLength={3}
              name="title"
              required
              placeholder="Назовите Ваш сон"
              className={clsx(style.dream_title_input, show && style._unactive)}
              aria-invalid={errors.title ? true : false}
            ></input>
            <textarea
              {...register("content")}
              id="content"
              minLength={25}
              name="content"
              required
              placeholder="Опишите Ваш сон подробнее"
              className={clsx(style.dream_input, show && style._unactive)}
              spellCheck
              aria-invalid={errors.content ? true : false}
            />
          </div>

          <button
            type="submit"
            className={clsx(
              style.dream_submit,
              show && style.dream_submit_closed,
            )}
            disabled={isValid && isSubmitting}
          >
            отправить
          </button>
        </form>
        <Cover />
        <Dreamline isVisible={isVisible} />
      </div>
    </>
  );
};
